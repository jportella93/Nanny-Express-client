# Nanny Express Client

<p align="center">
<img style="max-width:100px;max-height:500px;" src="https://firebasestorage.googleapis.com/v0/b/moving-free.appspot.com/o/car%2FVRpZcHu%20-%20Imgur.png?alt=media&token=42647de2-1918-4e21-81ad-e1f2fe63f6b0" />
</p>

----

Nanny express is a single web application, build to help mothers that want to search for  nannies but only the ones recommended for her friends.


## Getting started

1. Clone the repo

```
https://github.com/edgarcheverier/Nanny-Express-client
cd Nanny-Express-client
```

2. Install dependencies
```
npm install
```

3. Configure environment (optional)

- **Local**: copy `.env.example` to `.env` and fill in values.
- **Cloudflare Pages**: set the same variables in **Project Settings → Environment variables**.

Supported vars:

- **`REACT_APP_SERVER_URL`**: backend API root URL (leave empty for demo mode).
- **`REACT_APP_FACEBOOK_APP_ID`**: Facebook App ID (leave empty to use “demo mode” login).

4. Start development server
```
npm start

```

## Deployment (Cloudflare Pages)

- **Build command**: `npm run build`
- **Build output directory**: `build`
- **Environment variables** (optional):
  - `REACT_APP_SERVER_URL`
  - `REACT_APP_FACEBOOK_APP_ID`

This is a static client app (no server/database is required for the demo deployment). If you do have a backend, host it separately (e.g. Render) and point `REACT_APP_SERVER_URL` at it.
## Built with

* [React](https://facebook.github.io/react-native) - Front end library for building user interfaces
* [Redux](https://es.redux.js.org/) - Redux - predictable state container for JavaScript apps
* [OnsenUI](https://onsen.io/) - CSS Library

## Contributing

Improvements are welcome!

Fork the repo and do your thing. Push to your fork and submit a pull request.

## Author

Edgar Cheverier - [Github](https://github.com/edgarcheverier) - [LinkedIn](https://es.linkedin.com/in/edgar-hugo-cheverier-aguilar-886b3a86)

Christopher Harju - [Github](https://github.com/CKGHarju) - [LinkedIn](https://www.linkedin.com/in/christopher-harju-909b2362/)   

Jon Portella - [Github](https://github.com/jportella93) - [LinkedIn](https://linkedin.com/in/jonportella)

Cristina Guimaraes [Github](https://github.com/cristinaguimaraes), Original Project Idea


## License

This project is licensed under the MIT License.
