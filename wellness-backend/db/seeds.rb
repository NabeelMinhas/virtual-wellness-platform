# This file should contain all the record creation needed to seed the database with its default values.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

puts "Creating seed data..."

# Create sample clients
client1 = Client.create!(
  name: "John Doe",
  email: "john@example.com",
  phone: "1234567890",
  external_id: "1"
)

client2 = Client.create!(
  name: "Jane Smith",
  email: "jane@example.com",
  phone: "9876543210",
  external_id: "2"
)

# Create sample appointments
Appointment.create!(
  client: client1,
  time: 1.day.from_now.at_beginning_of_hour + 10.hours,
  external_id: "a1"
)

Appointment.create!(
  client: client2,
  time: 2.days.from_now.at_beginning_of_hour + 11.hours,
  external_id: "a2"
)

puts "Seed data created successfully!"
puts "Created #{Client.count} clients"
puts "Created #{Appointment.count} appointments"
