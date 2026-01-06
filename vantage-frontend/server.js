import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

async function createServer() {
    const app = express()
    const resolve = (p) => path.resolve(__dirname, p)

    // Create Vite server in middleware mode
    const vite = await (await import('vite')).createServer({
        server: { middlewareMode: true },
        appType: 'custom',
    })

    // vite's connect instance as middleware
    app.use(vite.middlewares)

    app.use('*', async (req, res, next) => {
        const url = req.originalUrl

        try {
            // Read index.html
            let template = fs.readFileSync(resolve('index.html'), 'utf-8')

            // 2. Apply Vite HTML transforms
            template = await vite.transformIndexHtml(url, template)

            // 3. Load the server entry
            const { render } = await vite.ssrLoadModule('/src/entry-server.jsx')

            // 4. Render the app HTML
            const { html } = render(url)

            // 5. Inject the app-rendered HTML into the template
            const appHtml = template.replace(`<!--ssr-outlet-->`, html)

            // 6. Send the rendered HTML back
            res.status(200).set({ 'Content-Type': 'text/html' }).end(appHtml)
        } catch (e) {
            vite.ssrFixStacktrace(e)
            next(e)
        }
    })

    app.listen(5173, () => {
        console.log('Server started at http://localhost:5173')
    })
}

createServer()