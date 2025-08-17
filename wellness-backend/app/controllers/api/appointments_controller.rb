class Api::AppointmentsController < ApplicationController
  def index
    @appointments = Appointment.includes(:client).upcoming
    
    render json: {
      appointments: @appointments.map do |appointment|
        {
          id: appointment.id,
          external_id: appointment.external_id,
          time: appointment.time,
          formatted_time: appointment.formatted_time,
          client: {
            id: appointment.client.id,
            name: appointment.client.name,
            email: appointment.client.email
          }
        }
      end
    }
  end
  
  def show
    @appointment = Appointment.includes(:client).find(params[:id])
    
    render json: {
      appointment: {
        id: @appointment.id,
        external_id: @appointment.external_id,
        time: @appointment.time,
        formatted_time: @appointment.formatted_time,
        client: {
          id: @appointment.client.id,
          name: @appointment.client.name,
          email: @appointment.client.email,
          phone: @appointment.client.phone
        }
      }
    }
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Appointment not found' }, status: :not_found
  end
  
  def create
    client = Client.find_by(external_id: appointment_params[:client_id])
    
    unless client
      return render json: { error: 'Client not found' }, status: :not_found
    end
    
    # Parse and validate the time parameter
    appointment_time = Time.parse(appointment_params[:time])
    
    # Create appointment in external API first
    external_api = ExternalApiService.new
    external_response = external_api.create_appointment(
      client_id: appointment_params[:client_id],
      time: appointment_time
    )
    
    # Create appointment in local database
    @appointment = Appointment.new(
      client: client,
      time: appointment_time,
      external_id: external_response['id']
    )
    
    if @appointment.save
      render json: {
        appointment: {
          id: @appointment.id,
          external_id: @appointment.external_id,
          time: @appointment.time,
          formatted_time: @appointment.formatted_time,
          client: {
            id: client.id,
            name: client.name,
            email: client.email
          }
        }
      }, status: :created
    else
      render json: { errors: @appointment.errors.full_messages }, status: :unprocessable_entity
    end
  rescue ArgumentError => e
    render json: { error: "Invalid time format: #{e.message}" }, status: :unprocessable_entity
  rescue => e
    render json: { error: e.message }, status: :unprocessable_entity
  end
  
  private
  
  def appointment_params
    params.require(:appointment).permit(:client_id, :time)
  end
end
