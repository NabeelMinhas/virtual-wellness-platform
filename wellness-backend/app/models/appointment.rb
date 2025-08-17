class Appointment < ApplicationRecord
  belongs_to :client
  
  validates :time, presence: true
  validates :external_id, presence: true, uniqueness: true
  
  scope :upcoming, -> { where('time >= ?', Time.current).order(:time) }
  scope :past, -> { where('time < ?', Time.current).order(time: :desc) }
  
  def formatted_time
    time.strftime('%B %d, %Y at %I:%M %p')
  end
end
