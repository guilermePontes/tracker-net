"use client"

import { useEffect, useRef } from "react"

export function GPSMapBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Configuração do mapa
    const gridSize = 60
    let offsetX = 0
    let offsetY = 0

    // Pontos de interesse (simulando locais no mapa)
    const points = [
      { x: 0.2, y: 0.3 },
      { x: 0.5, y: 0.5 },
      { x: 0.7, y: 0.2 },
      { x: 0.3, y: 0.7 },
      { x: 0.8, y: 0.6 },
    ]

    // Rota animada
    let routeProgress = 0

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Desenhar grid (ruas)
      ctx.strokeStyle = "rgba(51, 66, 87, 0.15)"
      ctx.lineWidth = 1

      // Linhas verticais
      for (let x = (offsetX % gridSize) - gridSize; x < canvas.width + gridSize; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      // Linhas horizontais
      for (let y = (offsetY % gridSize) - gridSize; y < canvas.height + gridSize; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Desenhar "avenidas" principais (linhas mais grossas)
      ctx.strokeStyle = "rgba(51, 66, 87, 0.25)"
      ctx.lineWidth = 3
      for (let x = (offsetX % (gridSize * 3)) - gridSize * 3; x < canvas.width + gridSize * 3; x += gridSize * 3) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }
      for (let y = (offsetY % (gridSize * 3)) - gridSize * 3; y < canvas.height + gridSize * 3; y += gridSize * 3) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Desenhar rota entre pontos
      ctx.strokeStyle = "rgba(0, 187, 255, 0.4)"
      ctx.lineWidth = 4
      ctx.setLineDash([10, 5])
      ctx.beginPath()

      const routePoints = points.slice(0, 3)
      for (let i = 0; i < routePoints.length; i++) {
        const px = routePoints[i].x * canvas.width
        const py = routePoints[i].y * canvas.height
        if (i === 0) {
          ctx.moveTo(px, py)
        } else {
          ctx.lineTo(px, py)
        }
      }
      ctx.stroke()
      ctx.setLineDash([])

      // Desenhar pontos de interesse
      points.forEach((point, index) => {
        const px = point.x * canvas.width
        const py = point.y * canvas.height

        const pulse = Math.sin(Date.now() / 417 + index) * 5 + 15
        ctx.beginPath()
        ctx.arc(px, py, pulse, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 187, 255, 0.1)"
        ctx.fill()

        // Círculo interno
        ctx.beginPath()
        ctx.arc(px, py, 8, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(51, 66, 87, 0.5)"
        ctx.fill()

        // Ponto central
        ctx.beginPath()
        ctx.arc(px, py, 4, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(0, 187, 255, 0.8)"
        ctx.fill()
      })

      routeProgress += 0.0024
      if (routeProgress > 1) routeProgress = 0

      const vehicleIndex = Math.floor(routeProgress * 2)
      const localProgress = (routeProgress * 2) % 1

      if (vehicleIndex < routePoints.length - 1) {
        const startPoint = routePoints[vehicleIndex]
        const endPoint = routePoints[vehicleIndex + 1]
        const vx = startPoint.x * canvas.width + (endPoint.x - startPoint.x) * canvas.width * localProgress
        const vy = startPoint.y * canvas.height + (endPoint.y - startPoint.y) * canvas.height * localProgress

        // Sombra do veículo
        ctx.beginPath()
        ctx.arc(vx, vy, 12, 0, Math.PI * 2)
        ctx.fillStyle = "rgba(51, 66, 87, 0.3)"
        ctx.fill()

        // Veículo
        ctx.beginPath()
        ctx.arc(vx, vy, 8, 0, Math.PI * 2)
        ctx.fillStyle = "#334257"
        ctx.fill()

        // Indicador de direção
        ctx.beginPath()
        ctx.arc(vx, vy, 4, 0, Math.PI * 2)
        ctx.fillStyle = "#00BBFF"
        ctx.fill()
      }

      offsetX += 0.12
      offsetY += 0.06
    }

    const animate = () => {
      draw()
      requestAnimationFrame(animate)
    }
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{
        maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
      }}
    />
  )
}
