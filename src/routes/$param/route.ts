import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/$param')({
    server: {
        handlers: {
            GET: ({ params }) => {
                return new Response("hello, " + params.param) 
            },
        },
    },

})

