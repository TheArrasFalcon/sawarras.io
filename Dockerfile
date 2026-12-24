FROM node:20-slim
WORKDIR /app
COPY . .
RUN npm install --production
ENV PORT=7860
CMD ["npm", "start"]
