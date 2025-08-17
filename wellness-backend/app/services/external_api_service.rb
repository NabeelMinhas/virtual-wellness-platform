class ExternalApiService
  include HTTParty
  
  base_uri ENV.fetch('EXTERNAL_API_BASE_URL', 'http://localhost:3002')
  
  def initialize(api_key = nil)
    @api_key = api_key || ENV.fetch('EXTERNAL_API_KEY', 'demo123')
  end
  
  def fetch_clients
    response = self.class.get('/clients', headers: auth_headers)
    handle_response(response)
  end
  
  def fetch_appointments
    response = self.class.get('/appointments', headers: auth_headers)
    handle_response(response)
  end
  
  def create_appointment(client_id:, time:)
    # Ensure time is properly formatted as ISO8601 string
    formatted_time = if time.is_a?(String)
      time
    elsif time.respond_to?(:iso8601)
      time.iso8601
    else
      raise ArgumentError, "Invalid time format: #{time.class}"
    end
    
    body = {
      client_id: client_id,
      time: formatted_time
    }
    
    response = self.class.post('/appointments', 
      headers: auth_headers.merge('Content-Type' => 'application/json'),
      body: body.to_json
    )
    handle_response(response)
  end
  
  private
  
  def auth_headers
    { 'Authorization' => "Bearer #{@api_key}" }
  end
  
  def handle_response(response)
    case response.code
    when 200, 201
      JSON.parse(response.body)
    when 401
      raise 'Unauthorized: Invalid API key'
    when 404
      raise 'Resource not found'
    when 422
      raise 'Validation error'
    else
      raise "API Error: #{response.code} - #{response.body}"
    end
  rescue JSON::ParserError
    raise 'Invalid JSON response from API'
  end
end
