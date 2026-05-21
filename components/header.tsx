"use client"

import { Button } from "./ui/button"

const header = () => {
  return (
    <Button onClick={() => console.log("Header button clicked")}>header</Button>
  )
}

export default header
