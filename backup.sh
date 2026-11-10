#!/bin/bash
#Creamos la carpeta
mkdir -p /home/a251629ml/Documents/abp-ggez/backups

#Guardamos la fecha de hoy
FECHA=$(date +%Y-%m-%d)

#Hacemos el backup comprimido y lo guardamos en la carpeta
docker exec abp-ggez-mongodb-1 mongodump --archive --gzip > /home/a251629ml/Documents/abp-ggez/backups/backup-$FECHA.gz

echo "Copia de seguridad del $FECHA completada."

#para restaurar:
#docker exec -i abp-ggez-mongodb-1 mongorestore --archive --gzip --drop < /home/a251629ml/Documents/abp-ggez/backups/backup-2026-11-10.gz