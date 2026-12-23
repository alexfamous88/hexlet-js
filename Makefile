# Makefile

install:
	npm install

dependencies:
	npm ci

lint:
	npx oxlint

lint-fix:
	npx oxlint --fix