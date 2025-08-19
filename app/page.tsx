"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Sofa, Phone, Mail, MapPin, Star, Check, X, Eye } from "lucide-react"

const defaultSofaProducts = [
  {
    id: 1,
    name: "Luxury Sectional Sofa",
    images: {
      Beige: "/luxury-sectional-living-room.png",
      Brown: "/luxury-brown-sectional-sofa.png",
      Grey: "/luxury-grey-sectional-sofa.png",
      "Navy Blue": "/luxury-navy-sectional.png",
    },
    description: "Spacious L-shaped sectional perfect for large living rooms with premium comfort.",
    price: "₹85,000 - ₹1,20,000",
    category: "Sectional",
    rating: 4.8,
    features: ["Premium Cushioning", "Stain Resistant", "Modular Design"],
    availableColors: ["Beige", "Brown", "Grey", "Navy Blue"],
  },
  {
    id: 2,
    name: "Elegant 3-Seater Sofa",
    images: {
      Beige: "/elegant-3-seater-sofa.png",
      Brown: "/elegant-brown-sofa.png",
      Black: "/elegant-black-sofa.png",
      White: "/elegant-white-sofa.png",
    },
    description: "Classic 3-seater design with sophisticated styling for modern homes.",
    price: "₹45,000 - ₹65,000",
    category: "3-Seater",
    rating: 4.6,
    features: ["Ergonomic Design", "Durable Frame", "Easy Maintenance"],
    availableColors: ["Beige", "Brown", "Black", "White"],
  },
  {
    id: 3,
    name: "Modern Recliner Sofa",
    images: {
      Brown: "/modern-recliner-sofa-contemporary.png",
      Black: "/placeholder-8qonf.png",
      Grey: "/modern-grey-recliner-sofa.png",
      Burgundy: "/modern-burgundy-recliner-sofa.png",
    },
    description: "Contemporary reclining sofa with adjustable comfort settings.",
    price: "₹55,000 - ₹75,000",
    category: "Recliner",
    rating: 4.7,
    features: ["Electric Reclining", "USB Charging", "Memory Foam"],
    availableColors: ["Brown", "Black", "Grey", "Burgundy"],
  },
  {
    id: 4,
    name: "Compact 2-Seater Sofa",
    images: {
      Beige: "/compact-two-seater-sofa.png",
      Grey: "/compact-grey-sofa.png",
      "Navy Blue": "/placeholder.svg?height=300&width=400",
      "Olive Green": "/placeholder.svg?height=300&width=400",
    },
    description: "Perfect for small spaces without compromising on comfort and style.",
    price: "₹25,000 - ₹40,000",
    category: "2-Seater",
    rating: 4.5,
    features: ["Space Saving", "Lightweight", "Easy Assembly"],
    availableColors: ["Beige", "Grey", "Navy Blue", "Olive Green"],
  },
  {
    id: 5,
    name: "Premium Chesterfield",
    images: {
      Brown: "/premium-chesterfield-sofa-leather.png",
      Black: "/placeholder.svg?height=300&width=400",
      Burgundy: "/placeholder.svg?height=300&width=400",
      White: "/placeholder.svg?height=300&width=400",
    },
    description: "Timeless Chesterfield design with genuine leather upholstery.",
    price: "₹95,000 - ₹1,50,000",
    category: "Classic",
    rating: 4.9,
    features: ["Genuine Leather", "Handcrafted", "Lifetime Warranty"],
    availableColors: ["Brown", "Black", "Burgundy", "White"],
  },
  {
    id: 6,
    name: "Contemporary Loveseat",
    images: {
      Grey: "/placeholder-yny9b.png",
      Beige: "/placeholder.svg?height=300&width=400",
      "Navy Blue": "/placeholder.svg?height=300&width=400",
      "Olive Green": "/placeholder.svg?height=300&width=400",
    },
    description: "Stylish loveseat perfect for cozy corners and intimate spaces.",
    price: "₹35,000 - ₹50,000",
    category: "Loveseat",
    rating: 4.4,
    features: ["Compact Design", "Soft Fabric", "Modern Styling"],
    availableColors: ["Grey", "Beige", "Navy Blue", "Olive Green"],
  },
]

const fabricOptions = ["Cotton", "Leather", "Linen", "Velvet", "Microfiber", "Polyester"]
const colorOptions = [
  "Beige",
  "Brown",
  "Black",
  "White",
  "Grey",
  "Navy Blue",
  "Burgundy",
  "Olive Green",
  "Yellow",
  "Red",
  "Blue",
  "Green",
]

export default function V9FurniturePage() {
  const [selectedSofa, setSelectedSofa] = useState(null)
  const [whatsappNumber, setWhatsappNumber] = useState("")
  const [selectedFabric, setSelectedFabric] = useState("")
  const [selectedColor, setSelectedColor] = useState("")
  const [customerName, setCustomerName] = useState("")
  const [additionalNotes, setAdditionalNotes] = useState("")
  const [selectedSofaColors, setSelectedSofaColors] = useState({})
  const [selectedGallerySofas, setSelectedGallerySofas] = useState([])
  const [viewingSofa, setViewingSofa] = useState(null)
  const [modalSelectedColor, setModalSelectedColor] = useState("")

  const [sofaProducts, setSofaProducts] = useState([])
  const [galleryItems, setGalleryItems] = useState([])

  useEffect(() => {
    loadAdminData()
  }, [])

  const loadAdminData = () => {
    const adminSofas = JSON.parse(localStorage.getItem("sofaItems") || "[]")

    const photoGallerySofas = adminSofas.filter((item) => item.showInPhotoGallery)
    const sofaCollectionSofas = adminSofas.filter((item) => item.showInSofaCollection)

    const convertedPhotoGallery = photoGallerySofas.map((item) => ({
      id: item.id,
      name: item.name,
      images: item.colors.reduce(
        (acc, color) => {
          acc[color.name] = color.image
          return acc
        },
        { default: item.image },
      ),
      description: item.description,
      price: item.price,
      category: item.category,
      rating: 4.5,
      features: item.features,
      availableColors: item.colors.map((c) => c.name),
    }))

    const convertedSofaCollection = sofaCollectionSofas.map((item) => ({
      id: item.id,
      name: item.name,
      images: item.colors.reduce(
        (acc, color) => {
          acc[color.name] = color.image
          return acc
        },
        { default: item.image },
      ),
      description: item.description,
      price: item.price,
      category: item.category,
      rating: 4.5,
      features: item.features,
      availableColors: item.colors.map((c) => c.name),
    }))

    if (convertedSofaCollection.length === 0) {
      setSofaProducts(defaultSofaProducts)
    } else {
      setSofaProducts(convertedSofaCollection)
    }

    if (convertedPhotoGallery.length === 0) {
      // Use first 6 items from sofa collection as fallback for gallery
      setGalleryItems(convertedSofaCollection.slice(0, 6))
    } else {
      setGalleryItems(convertedPhotoGallery)
    }
  }

  const handleColorSelect = (sofaId, color) => {
    setSelectedSofaColors((prev) => ({
      ...prev,
      [sofaId]: color,
    }))
  }

  const handleModalColorSelect = (color) => {
    setModalSelectedColor(color)
  }

  const getCurrentImage = (sofa) => {
    const selectedColor = selectedSofaColors[sofa.id] || sofa.availableColors[0]
    return sofa.images[selectedColor] || sofa.images[sofa.availableColors[0]]
  }

  const getModalImage = (sofa) => {
    const selectedColor = modalSelectedColor || sofa.availableColors[0]
    return sofa.images[selectedColor] || sofa.images[sofa.availableColors[0]]
  }

  const scrollToQuotation = (sofa) => {
    setSelectedSofa(sofa)
    document.getElementById("quotation-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleSubmitQuotation = () => {
    if ((!selectedSofa && selectedGallerySofas.length === 0) || !whatsappNumber || !customerName) {
      alert("Please fill in all required fields")
      return
    }

    const quotationData = {
      id: Date.now(),
      sofa: selectedSofa || selectedGallerySofas[0],
      customerName,
      whatsappNumber,
      selectedFabric,
      selectedColor,
      additionalNotes,
      timestamp: new Date().toISOString(),
      status: "pending",
    }

    const existingQuotations = JSON.parse(localStorage.getItem("quotations") || "[]")
    existingQuotations.push(quotationData)
    localStorage.setItem("quotations", JSON.stringify(existingQuotations))

    alert("Quotation sent successfully!")

    setSelectedSofa(null)
    setCustomerName("")
    setWhatsappNumber("")
    setSelectedFabric("")
    setSelectedColor("")
    setAdditionalNotes("")
    setSelectedGallerySofas([])
  }

  const handleGallerySelection = (sofa) => {
    setSelectedGallerySofas((prev) => {
      const isSelected = prev.some((s) => s.id === sofa.id)
      if (isSelected) {
        return prev.filter((s) => s.id !== sofa.id)
      } else {
        return [...prev, sofa]
      }
    })
  }

  const getQuotationForSelected = () => {
    if (selectedGallerySofas.length === 0) {
      alert("Please select at least one sofa from the gallery")
      return
    }
    document.getElementById("quotation-section")?.scrollIntoView({ behavior: "smooth" })
  }

  const handleViewSofa = (sofa, e) => {
    e.stopPropagation()
    setViewingSofa(sofa)
    setModalSelectedColor(sofa.availableColors[0])
  }

  const closeModal = () => {
    setViewingSofa(null)
    setModalSelectedColor("")
  }

  const scrollToSofaCollection = () => {
    const element = document.getElementById("sofa-collection")
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      const startPosition = window.pageYOffset
      const targetPosition = element.offsetTop - 80
      const distance = targetPosition - startPosition
      const duration = 1500
      let start = null

      function animation(currentTime) {
        if (start === null) start = currentTime
        const timeElapsed = currentTime - start
        const run = ease(timeElapsed, startPosition, distance, duration)
        window.scrollTo(0, run)
        if (timeElapsed < duration) requestAnimationFrame(animation)
      }

      function ease(t, b, c, d) {
        t /= d / 2
        if (t < 1) return (c / 2) * t * t + b
        t--
        return (-c / 2) * (t * (t - 2) - 1) + b
      }

      requestAnimationFrame(animation)
    }
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#EEEEEE" }}>
      <header style={{ backgroundColor: "#222831" }} className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sofa className="h-8 w-8" style={{ color: "#00ADB5" }} />
              <div>
                <h1 className="text-2xl font-bold text-white font-[family-name:var(--font-oxygen)]">V9 Furniture</h1>
                <p className="text-sm text-gray-300">Premium Sofas & Furniture</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-6 text-sm text-gray-300">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" style={{ color: "#00ADB5" }} />
                <span>+91 9010242523</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" style={{ color: "#00ADB5" }} />
                <span>info@v9furniture.com</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="py-16" style={{ backgroundColor: "#EEEEEE" }}>
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-4xl md:text-5xl font-bold mb-6 font-[family-name:var(--font-oxygen)]"
            style={{ color: "#222831" }}
          >
            Premium Sofas for Your Perfect Home
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto" style={{ color: "#222831" }}>
            Discover our exclusive collection of handcrafted sofas. From classic designs to modern comfort, find the
            perfect piece for your living space.
          </p>
          <Button
            size="lg"
            className="text-white hover:opacity-90 transition-opacity"
            style={{ backgroundColor: "#00ADB5" }}
            onClick={scrollToSofaCollection}
          >
            Explore Our Collection
          </Button>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#EEEEEE" }}>
        <div className="container mx-auto px-4">
          <h3
            className="text-3xl font-bold text-center mb-4 font-[family-name:var(--font-oxygen)]"
            style={{ color: "#222831" }}
          >
            Photo Gallery
          </h3>
          <p className="text-center mb-8 max-w-2xl mx-auto" style={{ color: "#222831" }}>
            Browse our complete collection and select multiple sofas you're interested in to get a combined quotation
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
            {galleryItems.map((sofa, index) => (
              <div
                key={`gallery-${sofa.id}-${index}`}
                className="relative group cursor-pointer"
                onClick={() => handleGallerySelection(sofa)}
              >
                <div
                  className={`relative overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                    selectedGallerySofas.some((s) => s.id === sofa.id) ? "shadow-lg scale-105" : "hover:border-gray-400"
                  }`}
                  style={{
                    borderColor: selectedGallerySofas.some((s) => s.id === sofa.id) ? "#00ADB5" : "transparent",
                  }}
                >
                  <img
                    src={getCurrentImage(sofa) || "/placeholder.svg"}
                    alt={sofa.name}
                    className="w-full h-32 md:h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                  />

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={(e) => handleViewSofa(sofa, e)}
                    className="absolute top-2 right-2 h-8 w-8 p-0 bg-white/90 hover:bg-white shadow-md border border-gray-200 opacity-100"
                  >
                    <Eye className="h-4 w-4 text-gray-700" />
                  </Button>

                  {selectedGallerySofas.some((s) => s.id === sofa.id) && (
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ backgroundColor: "rgba(0, 173, 181, 0.2)" }}
                    >
                      <div className="text-white rounded-full p-2" style={{ backgroundColor: "#00ADB5" }}>
                        <Check className="h-4 w-4" />
                      </div>
                    </div>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                    <p className="text-white text-xs font-medium truncate">{sofa.name}</p>
                    <p className="text-white/80 text-xs">{sofa.price}</p>
                    <p className="text-white/60 text-xs">{selectedSofaColors[sofa.id] || sofa.availableColors[0]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedGallerySofas.length > 0 && (
            <div className="text-center">
              <p className="mb-4" style={{ color: "#222831" }}>
                {selectedGallerySofas.length} sofa{selectedGallerySofas.length > 1 ? "s" : ""} selected
              </p>
              <Button
                onClick={getQuotationForSelected}
                className="text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "#00ADB5" }}
                size="lg"
              >
                Get Quotation for Selected Sofas
              </Button>
            </div>
          )}
        </div>
      </section>

      <section id="sofa-collection" className="py-16" style={{ backgroundColor: "#EEEEEE" }}>
        <div className="container mx-auto px-4">
          <h3
            className="font-bold text-center mb-12 font-[family-name:var(--font-oxygen)] text-2xl md:text-4xl"
            style={{ color: "#222831" }}
          >
            Our Sofa Collection
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
            {sofaProducts.map((sofa, index) => (
              <Card
                key={sofa.id}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={getCurrentImage(sofa) || "/placeholder.svg"}
                      alt={sofa.name}
                      className="w-full h-40 md:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge
                      className="absolute top-2 md:top-4 left-2 md:left-4 text-white text-xs"
                      style={{ backgroundColor: "#00ADB5" }}
                    >
                      {sofa.category}
                    </Badge>
                    {selectedGallerySofas.some((s) => s.id === sofa.id) && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleGallerySelection(sofa)
                        }}
                        className="absolute top-2 md:top-4 right-2 md:right-4 h-6 w-6 md:h-8 md:w-8 p-0 text-xs"
                      >
                        ×
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-3 md:p-6">
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle
                      className="text-lg md:text-xl font-[family-name:var(--font-oxygen)]"
                      style={{ color: "#222831" }}
                    >
                      {sofa.name}
                    </CardTitle>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs md:text-sm" style={{ color: "#222831" }}>
                        {sofa.rating}
                      </span>
                    </div>
                  </div>
                  <CardDescription
                    className="mb-3 md:mb-4 text-xs md:text-sm line-clamp-2"
                    style={{ color: "#222831" }}
                  >
                    {sofa.description}
                  </CardDescription>
                  <div className="mb-3 md:mb-4">
                    <p className="text-xs md:text-sm font-medium mb-1 md:mb-2" style={{ color: "#00ADB5" }}>
                      Available Colors:
                    </p>
                    <div className="flex flex-wrap gap-1 md:gap-2">
                      {sofa.availableColors.map((color) => (
                        <button
                          key={color}
                          onClick={() => handleColorSelect(sofa.id, color)}
                          className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 transition-all duration-200 ${
                            (selectedSofaColors[sofa.id] || sofa.availableColors[0]) === color
                              ? "scale-110 shadow-md"
                              : "hover:border-gray-400"
                          }`}
                          style={{
                            borderColor:
                              (selectedSofaColors[sofa.id] || sofa.availableColors[0]) === color ? "#00ADB5" : "#ccc",
                            backgroundColor:
                              color === "Beige"
                                ? "#F5F5DC"
                                : color === "Brown"
                                  ? "#8B4513"
                                  : color === "Black"
                                    ? "#000000"
                                    : color === "White"
                                      ? "#FFFFFF"
                                      : color === "Grey"
                                        ? "#808080"
                                        : color === "Navy Blue"
                                          ? "#000080"
                                          : color === "Burgundy"
                                            ? "#800020"
                                            : color === "Olive Green"
                                              ? "#808000"
                                              : color === "Yellow"
                                                ? "#FFFF00"
                                                : color === "Red"
                                                  ? "#FF0000"
                                                  : color === "Blue"
                                                    ? "#0000FF"
                                                    : color === "Green"
                                                      ? "#008000"
                                                      : "#cccccc",
                          }}
                          title={color}
                        />
                      ))}
                    </div>
                    <p className="text-xs mt-1" style={{ color: "#222831" }}>
                      Selected: {selectedSofaColors[sofa.id] || sofa.availableColors[0]}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1 md:gap-2 mb-3 md:mb-4">
                    {sofa.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700 text-xs px-2 py-1">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  <p className="text-base md:text-lg font-semibold mb-3 md:mb-4" style={{ color: "#00ADB5" }}>
                    {sofa.price}
                  </p>
                </CardContent>
                <CardFooter className="p-3 md:p-6 pt-0">
                  {selectedGallerySofas.some((s) => s.id === sofa.id) ? (
                    <Button
                      onClick={() => handleGallerySelection(sofa)}
                      variant="outline"
                      className="w-full border-red-500 text-red-500 hover:bg-red-50 text-sm md:text-base py-2"
                    >
                      Remove from Selection
                    </Button>
                  ) : (
                    <Button
                      onClick={() => handleGallerySelection(sofa)}
                      className="w-full text-white hover:opacity-90 transition-opacity text-sm md:text-base py-2"
                      style={{ backgroundColor: "#00ADB5" }}
                    >
                      Add to Selection
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="quotation-section" className="py-16" style={{ backgroundColor: "#EEEEEE" }}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <h3
              className="text-3xl font-bold text-center mb-8 font-[family-name:var(--font-oxygen)]"
              style={{ color: "#222831" }}
            >
              Get Your Custom Quotation
            </h3>

            {selectedSofa && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <img
                        src={getCurrentImage(selectedSofa) || "/placeholder.svg"}
                        alt={selectedSofa.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div>
                        <h4 className="text-xl font-[family-name:var(--font-work-sans)]">{selectedSofa.name}</h4>
                        <p className="text-muted-foreground">{selectedSofa.price}</p>
                        <p className="text-sm text-muted-foreground">
                          Color: {selectedSofaColors[selectedSofa.id] || selectedSofa.availableColors[0]}
                        </p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedSofa(null)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      Remove
                    </Button>
                  </CardTitle>
                </CardHeader>
              </Card>
            )}

            {selectedGallerySofas.length > 0 && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="font-[family-name:var(--font-work-sans)]">
                    Selected Sofas from Gallery
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedGallerySofas.map((sofa) => (
                      <div key={sofa.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <img
                          src={getCurrentImage(sofa) || "/placeholder.svg"}
                          alt={sofa.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h5 className="font-medium text-sm">{sofa.name}</h5>
                          <p className="text-xs text-muted-foreground">{sofa.price}</p>
                          <p className="text-xs text-muted-foreground">
                            Color: {selectedSofaColors[sofa.id] || sofa.availableColors[0]}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleGallerySelection(sofa)}
                          className="text-red-500 hover:text-red-700"
                        >
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-white">
              <CardHeader>
                <CardTitle className="font-[family-name:var(--font-oxygen)]" style={{ color: "#222831" }}>
                  Quotation Details
                </CardTitle>
                <CardDescription style={{ color: "#222831" }}>
                  Fill in your details and preferences to get a personalized quotation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="customerName">Full Name *</Label>
                    <Input
                      className="border-slate-300 border"
                      id="customerName"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp Number *</Label>
                    <Input
                      className="border-slate-300 border"
                      id="whatsapp"
                      value={whatsappNumber}
                      onChange={(e) => setWhatsappNumber(e.target.value)}
                      placeholder="+91 98765 43210"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fabric">Fabric Type</Label>
                    <Select value={selectedFabric} onValueChange={setSelectedFabric}>
                      <SelectTrigger className="border-slate-200">
                        <SelectValue placeholder="Select fabric type" />
                      </SelectTrigger>
                      <SelectContent>
                        {fabricOptions.map((fabric) => (
                          <SelectItem key={fabric} value={fabric}>
                            {fabric}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <Select value={selectedColor} onValueChange={setSelectedColor}>
                      <SelectTrigger className="border-slate-300">
                        <SelectValue placeholder="Select color" />
                      </SelectTrigger>
                      <SelectContent>
                        {colorOptions.map((color) => (
                          <SelectItem key={color} value={color}>
                            {color}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes (Optional)</Label>
                  <Textarea
                    className="border-slate-300 border"
                    id="notes"
                    value={additionalNotes}
                    onChange={(e) => setAdditionalNotes(e.target.value)}
                    placeholder="Any specific requirements or questions..."
                    rows={3}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  onClick={handleSubmitQuotation}
                  className="w-full text-white hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "#00ADB5" }}
                  size="lg"
                >
                  Send
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {viewingSofa && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white/90 hover:bg-white shadow-md border border-gray-200"
              >
                <X className="h-4 w-4 text-gray-700" />
              </Button>
              <img
                src={getModalImage(viewingSofa) || "/placeholder.svg"}
                alt={viewingSofa.name}
                className="w-full h-64 md:h-80 object-cover rounded-t-lg"
              />
            </div>
            <div className="p-6 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{viewingSofa.name}</h3>
                <div className="flex items-center space-x-1">
                  <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-medium text-gray-900">{viewingSofa.rating}</span>
                </div>
              </div>
              <p className="mb-4" style={{ color: "#222831" }}>
                {viewingSofa.description}
              </p>
              <p className="text-xl font-semibold mb-4" style={{ color: "#00ADB5" }}>
                {viewingSofa.price}
              </p>

              <div className="mb-4">
                <p className="font-medium mb-2" style={{ color: "#222831" }}>
                  Available Colors:
                </p>
                <div className="flex flex-wrap gap-2">
                  {viewingSofa.availableColors.map((color) => (
                    <label
                      key={color}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        (modalSelectedColor || viewingSofa.availableColors[0]) === color
                          ? "shadow-md scale-105"
                          : "hover:border-gray-400"
                      }`}
                      style={{
                        borderColor:
                          (modalSelectedColor || viewingSofa.availableColors[0]) === color ? "#00ADB5" : "#ccc",
                        backgroundColor:
                          (modalSelectedColor || viewingSofa.availableColors[0]) === color ? "#f0f9ff" : "#f9f9f9",
                      }}
                    >
                      <input
                        type="radio"
                        name="modalColor"
                        value={color}
                        checked={(modalSelectedColor || viewingSofa.availableColors[0]) === color}
                        onChange={() => handleModalColorSelect(color)}
                        className="sr-only"
                      />
                      <div
                        className="w-5 h-5 rounded-full border-2 border-gray-300"
                        style={{
                          backgroundColor:
                            color === "Beige"
                              ? "#F5F5DC"
                              : color === "Brown"
                                ? "#8B4513"
                                : color === "Black"
                                  ? "#000000"
                                  : color === "White"
                                    ? "#FFFFFF"
                                    : color === "Grey"
                                      ? "#808080"
                                      : color === "Navy Blue"
                                        ? "#000080"
                                        : color === "Burgundy"
                                          ? "#800020"
                                          : color === "Olive Green"
                                            ? "#808000"
                                            : color === "Yellow"
                                              ? "#FFFF00"
                                              : color === "Red"
                                                ? "#FF0000"
                                                : color === "Blue"
                                                  ? "#0000FF"
                                                  : color === "Green"
                                                    ? "#008000"
                                                    : "#cccccc",
                        }}
                      />
                      <span className="text-sm font-medium text-gray-700">{color}</span>
                    </label>
                  ))}
                </div>
                <p className="text-sm mt-2" style={{ color: "#222831" }}>
                  Selected: {modalSelectedColor || viewingSofa.availableColors[0]}
                </p>
              </div>

              <div className="mb-6">
                <p className="font-medium mb-2 text-gray-900">Features:</p>
                <div className="flex flex-wrap gap-2">
                  {viewingSofa.features.map((feature, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => {
                    scrollToQuotation(viewingSofa)
                    closeModal()
                  }}
                  className="flex-1 text-white hover:opacity-90 transition-opacity"
                  style={{ backgroundColor: "#00ADB5" }}
                >
                  Get Quotation
                </Button>
                <Button
                  onClick={() => {
                    handleGallerySelection(viewingSofa)
                    closeModal()
                  }}
                  className={`flex-1 ${
                    selectedGallerySofas.some((s) => s.id === viewingSofa.id)
                      ? "border-red-500 text-red-500 hover:bg-red-50"
                      : "text-white hover:opacity-90 transition-opacity"
                  }`}
                  style={{
                    backgroundColor: selectedGallerySofas.some((s) => s.id === viewingSofa.id) ? "" : "#00ADB5",
                  }}
                  variant={selectedGallerySofas.some((s) => s.id === viewingSofa.id) ? "outline" : "default"}
                >
                  {selectedGallerySofas.some((s) => s.id === viewingSofa.id)
                    ? "Remove from Selection"
                    : "Add to Selection"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer style={{ backgroundColor: "#222831" }} className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Sofa className="h-6 w-6" style={{ color: "#00ADB5" }} />
                <h4 className="text-lg font-bold text-white font-[family-name:var(--font-oxygen)]">V9 Furniture</h4>
              </div>
              <p className="text-gray-300 mb-4">
                Creating beautiful, comfortable spaces with premium quality furniture since 2020.
              </p>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4 font-[family-name:var(--font-oxygen)]">Contact Info</h5>
              <div className="space-y-2 text-gray-300">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" style={{ color: "#00ADB5" }} />
                  <span>+91 9010242523</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" style={{ color: "#00ADB5" }} />
                  <span>info@v9furniture.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4" style={{ color: "#00ADB5" }} />
                  <span>Hyderabad, Telangana</span>
                </div>
              </div>
            </div>
            <div>
              <h5 className="font-semibold text-white mb-4 font-[family-name:var(--font-oxygen)]">Business Hours</h5>
              <div className="space-y-2 text-gray-300">
                <p>Monday - Saturday: 10:00 AM - 8:00 PM</p>
                <p>Sunday: 11:00 AM - 6:00 PM</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 V9 Furniture. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
