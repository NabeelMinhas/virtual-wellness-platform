class Client < ApplicationRecord
  has_many :appointments, dependent: :destroy
  
  validates :name, presence: true
  validates :email, presence: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :phone, presence: true
  validates :external_id, presence: true, uniqueness: true
  
  scope :ordered, -> { order(:name) }
end
