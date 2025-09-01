import type { ReactNode } from "react"

interface PageProps{
    title: string
    children: ReactNode
}
function Page({title, children}:PageProps){
    return(
        <div>
        <h2 className="text-center mb-4 text-secondary fst-italic">{title}</h2>
            {children}
        </div>
    )
}

export default Page