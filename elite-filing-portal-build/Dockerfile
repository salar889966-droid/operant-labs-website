FROM node:22-alpine
WORKDIR /app
COPY source*.b64 /tmp/source/
RUN cat /tmp/source/source*.b64 | base64 -d > /tmp/elite-filing-src.tgz && tar -xzf /tmp/elite-filing-src.tgz -C /app && rm -rf /tmp/source /tmp/elite-filing-src.tgz
RUN npm install --omit=dev --no-audit --no-fund
ENV NODE_ENV=production
ENV PORT=8080
EXPOSE 8080
CMD ["node","server.js"]
