class Api::SyncController < ApplicationController
  def sync
    sync_service = SyncService.new
    sync_service.sync_all
    
    render json: { 
      message: 'Data synchronized successfully',
      timestamp: Time.current
    }
  rescue => e
    render json: { 
      error: 'Sync failed',
      message: e.message 
    }, status: :unprocessable_entity
  end
end
