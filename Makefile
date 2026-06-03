.PHONY: build run stop test clean

build:
	docker build -t fit4110/core-business:lab04 .

run:
	docker run --rm -p 8000:8000 --name core-business fit4110/core-business:lab04

stop:
	docker stop core-business || true

test:
	npm run test:local

clean:
	docker rmi fit4110/core-business:lab04 || true