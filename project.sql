DROP TABLE IF EXISTS Transactions;
DROP TABLE IF EXISTS Users;

CREATE TABLE Users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,
    balance DECIMAL(10,2) DEFAULT 0
);

CREATE TABLE Transactions (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    sender_id INT,
    receiver_id INT,
    amount DECIMAL(10,2),
    transaction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (sender_id) REFERENCES Users(user_id),
    FOREIGN KEY (receiver_id) REFERENCES Users(user_id)
);


-- Insert users
INSERT INTO Users (name, email, password, balance)
VALUES 
('Thrupthi', 'thrupthi@gmail.com', '12345', 1000),
('User2', 'user2@gmail.com', '12345', 500);

-- View users
SELECT * FROM Users;
-- Money transfer

UPDATE Users
SET balance = balance - 200
WHERE user_id = 1;

UPDATE Users
SET balance = balance + 200
WHERE user_id = 2;

INSERT INTO Transactions (sender_id, receiver_id, amount, transaction_date)
VALUES (1, 2, 200, datetime('now'));

--- Step 1: Check balance
SELECT balance FROM Users WHERE user_id = 1;

-- Step 2: Transfer only if enough balance

UPDATE Users
SET balance = balance - 200
WHERE user_id = 1 AND balance >= 200;

-- Step 3: Add to receiver only if sender updated

UPDATE Users
SET balance = balance + 200
WHERE user_id = 2 
AND (SELECT balance FROM Users WHERE user_id = 1) >= 0;

-- Step 4: Insert transaction with status

INSERT INTO Transactions (sender_id, receiver_id, amount, transaction_date, status)
VALUES (1, 2, 200, datetime('now'), 'SUCCESS');

-- Step 5: Final check
SELECT * FROM Users;
SELECT * FROM Transactions;