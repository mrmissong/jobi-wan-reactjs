# -------- Base image --------
    FROM node:20-alpine AS base
    WORKDIR /app
    
    # -------- Dependencies --------
    FROM base AS deps
    COPY package*.json ./
    RUN npm install --production=false
    
    # -------- Build --------
    FROM base AS build
    COPY --from=deps /app/node_modules ./node_modules
    COPY . .
    RUN npm run build
    
    # -------- Production --------
    FROM node:20-alpine AS runner
    WORKDIR /app
    
    ENV NODE_ENV=production
    
    COPY --from=build /app/package.json ./
    COPY --from=build /app/node_modules ./node_modules
    COPY --from=build /app/.next ./.next
    COPY --from=build /app/public ./public
    COPY --from=build /app/next.config.* ./
    
    EXPOSE 3000
    
    CMD ["npm", "run", "start"]
    