# variables.tf
variable "admin_user" {
  default = "admin"
}

variable "admin_password" {
  sensitive = true
}

variable "db_password" {
  sensitive = true
}

variable "mssql_sa_password" {
  sensitive = true
}