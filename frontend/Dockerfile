FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
# We use legacy peer deps because of React 19 vs React Quill 2.0.0 mismatch
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
