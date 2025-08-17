class Api::ClientsController < ApplicationController
  def index
    @clients = Client.includes(:appointments).ordered
    
    render json: {
      clients: @clients.map do |client|
        {
          id: client.id,
          external_id: client.external_id,
          name: client.name,
          email: client.email,
          phone: client.phone,
          appointment_count: client.appointments.count
        }
      end
    }
  end
  
  def show
    @client = Client.includes(:appointments).find(params[:id])
    
    render json: {
      client: {
        id: @client.id,
        external_id: @client.external_id,
        name: @client.name,
        email: @client.email,
        phone: @client.phone,
        appointments: @client.appointments.map do |appointment|
          {
            id: appointment.id,
            time: appointment.time,
            formatted_time: appointment.formatted_time
          }
        end
      }
    }
  rescue ActiveRecord::RecordNotFound
    render json: { error: 'Client not found' }, status: :not_found
  end
end
