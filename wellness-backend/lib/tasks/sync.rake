namespace :sync do
  desc "Sync clients and appointments from external API"
  task all: :environment do
    puts "Starting data sync..."
    
    begin
      sync_service = SyncService.new
      sync_service.sync_all
      puts "Data sync completed successfully!"
    rescue => e
      puts "Data sync failed: #{e.message}"
      exit 1
    end
  end
  
  desc "Sync only clients from external API"
  task clients: :environment do
    puts "Starting clients sync..."
    
    begin
      sync_service = SyncService.new
      sync_service.sync_clients
      puts "Clients sync completed successfully!"
    rescue => e
      puts "Clients sync failed: #{e.message}"
      exit 1
    end
  end
  
  desc "Sync only appointments from external API"
  task appointments: :environment do
    puts "Starting appointments sync..."
    
    begin
      sync_service = SyncService.new
      sync_service.sync_appointments
      puts "Appointments sync completed successfully!"
    rescue => e
      puts "Appointments sync failed: #{e.message}"
      exit 1
    end
  end
end
