FROM nginx:alpine
COPY index.html counter.js /usr/share/nginx/html/
EXPOSE 80
