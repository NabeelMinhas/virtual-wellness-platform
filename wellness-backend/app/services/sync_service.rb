class SyncService
  def initialize
    @api_service = ExternalApiService.new
  end
  
  def sync_all
    sync_clients
    sync_appointments
  end
  
  def sync_clients
    clients_data = @api_service.fetch_clients
    clients_data.each do |client_data|
      client = Client.find_or_initialize_by(external_id: client_data['id'])
      client.assign_attributes(
        name: client_data['name'],
        email: client_data['email'],
        phone: client_data['phone']
      )
      client.save!
    end
  rescue => e
    Rails.logger.error "Failed to sync clients: #{e.message}"
    raise e
  end
  
  def sync_appointments
    appointments_data = @api_service.fetch_appointments
    
    appointments_data.each do |appointment_data|
      client = Client.find_by(external_id: appointment_data['client_id'])
      next unless client
      
      appointment = Appointment.find_or_initialize_by(external_id: appointment_data['id'])
      appointment.assign_attributes(
        client: client,
        time: Time.parse(appointment_data['time'])
      )
      appointment.save!
    end
  rescue => e
    Rails.logger.error "Failed to sync appointments: #{e.message}"
    raise e
  end
end
