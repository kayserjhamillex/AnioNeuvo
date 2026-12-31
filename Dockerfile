# Etapa 1: comprime los textos una sola vez, para no gastar CPU en cada visita
FROM nginxinc/nginx-unprivileged:stable-alpine AS build
USER root
WORKDIR /site
COPY index.html ./
COPY assets/ assets/
COPY css/ css/
COPY js/ js/
RUN find . -type f \( -name '*.html' -o -name '*.css' -o -name '*.js' \) -exec gzip -9 -k {} +

# Etapa 2: solo nginx y los archivos listos
FROM nginxinc/nginx-unprivileged:stable-alpine
COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY --from=build /site /usr/share/nginx/html

EXPOSE 28427

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:28427/healthz || exit 1

ENTRYPOINT ["nginx", "-g", "daemon off;"]
CMD []
