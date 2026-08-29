CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT SELECT, INSERT, UPDATE ON your_database_name.* TO 'store_manager'@'localhost';

GRANT DELETE ON retail_store.sales TO "store_manager"@"localhost"