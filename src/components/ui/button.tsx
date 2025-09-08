import { ButtonHTMLAttributes } from 'react'
export function Button(props:ButtonHTMLAttributes<HTMLButtonElement>){ const {className='',...rest}=props; return <button className={`btn ${className}`} {...rest} /> }
export function ButtonOutline(props:ButtonHTMLAttributes<HTMLButtonElement>){ const {className='',...rest}=props; return <button className={`btn-outline ${className}`} {...rest} /> }