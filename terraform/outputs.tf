output "ec2_public_ip" {
  description = "Public IP address of the MERN EC2 server"
  value       = aws_instance.mern_server.public_ip
}

output "security_group_id" {
  description = "ID of the MERN Security Group"
  value       = aws_security_group.mern_sg.id
}
