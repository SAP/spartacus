# node:22 required: @octokit/core@7+ and normalize-newline@4+ are ESM-only;
# Node 22.12+ added require(ESM) support that lets CJS code load them.
# node:18 throws ERR_REQUIRE_ESM at runtime for both packages.
FROM node:22

COPY package.json /
COPY package-lock.json /

RUN npm ci

# Copy sources into src/ to match the local directory layout expected by tsconfig.json
COPY src/*.ts /src/
COPY tsconfig.json /

RUN ["npm", "run", "build"]

ENTRYPOINT ["node", "/src/index.js"]
