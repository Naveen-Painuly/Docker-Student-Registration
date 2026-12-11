
# Step 1: Use official Python base image
FROM python:3.12-slim

# Step 2: Set working directory inside container
WORKDIR /app

# Step 3: Copy dependency file
COPY requirements.txt .

# Step 4: Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Step 5: Copy application code
COPY app.py .

# Step 6: Document the application port
EXPOSE 5000

# Step 7: Start Flask application
CMD ["python", "app.py"]

