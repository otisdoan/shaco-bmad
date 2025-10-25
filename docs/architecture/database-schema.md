## Database Schema

### Users Table

- id (UUID, primary key)
- email (string, unique)
- password_hash (string)
- student_verified (boolean)
- created_at (timestamp)

### Products Table

- id (UUID, primary key)
- name (string)
- description (text)
- price (decimal)
- student_price (decimal)
- category (string)
- created_at (timestamp)

### Orders Table

- id (UUID, primary key)
- user_id (UUID, foreign key to users)
- total (decimal)
- status (string)
- created_at (timestamp)
