import { ReactNode } from 'react'
export function Card({children,className=''}:{children:ReactNode,className?:string}){ return <div className={`card ${className}`}>{children}</div> }
export function CardContent({children}:{children:ReactNode}){ return <div>{children}</div> }
export function CardHeader({children}:{children:ReactNode}){ return <div className="mb-2">{children}</div> }
export function CardTitle({children}:{children:ReactNode}){ return <h3 className="text-lg font-semibold">{children}</h3> }