import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$param/foo')({
    server: {
        handlers: {
            GET: ({ params }) => {
                return new Response("hello, nested " + params.param)
            },
        }, 
    },
})
