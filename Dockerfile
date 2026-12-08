FROM node:20-slim AS frontend

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY public ./public
COPY src ./src
RUN npm run build

FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY manage.py ./
COPY nathan_django ./nathan_django
COPY sweets ./sweets
COPY --from=frontend /app/build ./build

RUN python manage.py collectstatic --noinput

CMD sh -c "python manage.py migrate && gunicorn nathan_django.wsgi:application --bind 0.0.0.0:${PORT:-10000}"
