# Ain't it good to know you've got a friend?

## Frontend

if you want to create your react project from scratch use `npx create-react-app frontend --template typescript`

### To run the project

If you have never run this before:

```sh
npm install
```

if you already installed dependencies:

```sh
npm start
```

browser should open http://localhost:3000 with React welcome page

## Backend

Accept security warnings on curl:

```sh
curl http://localhost:5019/WeatherForecast

Security Warning: Script Execution Risk
Invoke-WebRequest parses the content of the web page. Script code in the web page might be run when the page is parsed.
      RECOMMENDED ACTION:
      Use the -UseBasicParsing switch to avoid script code execution.

      Do you want to continue?

[Y] Yes  [A] Yes to All
```

Export onenapi.json for Postman if needed

```sh
cd backend
curl -o openapi.json http://localhost:5019/openapi/v1.json
```

Import as collection in Postman, adjust {{baseUrl}} variable to `https://localhost:7166` without trailing slash.
