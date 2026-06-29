# Gunakan base image Node.js
FROM node:18-alpine

# Tentukan working directory di dalam kontainer
WORKDIR /app

# Salin package.json dan install dependencies
COPY app/package.json ./
RUN npm install

# Salin seluruh kode aplikasi
COPY app/ .

# Jalankan aplikasi
EXPOSE 3000
CMD ["node", "index.js"]