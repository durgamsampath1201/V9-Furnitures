"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Sofa,
  Calendar,
  Phone,
  User,
  Palette,
  FactoryIcon as Fabric,
  MessageSquare,
  Trash2,
  Lock,
  Eye,
  EyeOff,
  Mail,
  Plus,
  Upload,
  Edit,
  Save,
  X,
} from "lucide-react"

interface QuotationRequest {
  id: number
  sofa: {
    id: number
    name: string
    description: string
    price: string
    image: string
    category: string
  }
  customerName: string
  whatsappNumber: string
  selectedFabric: string
  selectedColor: string
  additionalNotes: string
  timestamp: string
  status: "pending" | "contacted" | "completed"
}

interface GalleryItem {
  id: number
  name: string
  image: string
  description: string
  category: string
  colors: string[]
  timestamp: string
}

interface SofaItem {
  id: number
  name: string
  description: string
  price: string
  image: string
  category: string
  features: string[]
  colors: { name: string; image: string }[]
  timestamp: string
  showInPhotoGallery: boolean
  showInSofaCollection: boolean
}

export default function AdminPage() {
  const [quotations, setQuotations] = useState<QuotationRequest[]>([])
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([])
  const [sofaItems, setSofaItems] = useState<SofaItem[]>([])
  const [editingGalleryItem, setEditingGalleryItem] = useState<number | null>(null)
  const [editingGalleryData, setEditingGalleryData] = useState({
    name: "",
    image: "",
    description: "",
    category: "",
    price: "",
    features: [""],
    colors: [{ name: "", image: "" }],
  })
  const [editingSofaItem, setEditingSofaItem] = useState<number | null>(null)
  const [editingSofaData, setEditingSofaData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
    features: [""],
    colors: [{ name: "", image: "" }],
    showInPhotoGallery: false,
    showInSofaCollection: true,
  })

  const [newSofaItem, setNewSofaItem] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    description: "",
    features: [""],
    colors: [{ name: "", image: "" }],
    showInPhotoGallery: false,
    showInSofaCollection: true,
  })
  const [newGalleryItem, setNewGalleryItem] = useState({
    name: "",
    image: "",
    description: "",
    category: "",
    price: "",
    features: [""],
    colors: [{ name: "", image: "" }],
  })
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const ADMIN_PASSWORD = "v9admin2024"

  useEffect(() => {
    const authStatus = sessionStorage.getItem("v9AdminAuth")
    if (authStatus === "authenticated") {
      setIsAuthenticated(true)
      loadQuotations()
      loadGalleryItems()
      loadSofaItems()
    }
  }, [])

  const loadQuotations = () => {
    const savedQuotations = JSON.parse(localStorage.getItem("quotations") || "[]")
    setQuotations(
      savedQuotations.sort(
        (a: QuotationRequest, b: QuotationRequest) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      ),
    )
  }

  const loadGalleryItems = () => {
    const savedGallery = JSON.parse(localStorage.getItem("galleryItems") || "[]")
    setGalleryItems(
      savedGallery.sort(
        (a: GalleryItem, b: GalleryItem) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
      ),
    )
  }

  const loadSofaItems = () => {
    const savedSofas = JSON.parse(localStorage.getItem("sofaItems") || "[]")
    setSofaItems(
      savedSofas.sort((a: SofaItem, b: SofaItem) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()),
    )
  }

  const addGalleryItem = () => {
    if (!newGalleryItem.name || !newGalleryItem.image) {
      alert("Please fill in name and image URL")
      return
    }

    const galleryItem: GalleryItem = {
      id: Date.now(),
      ...newGalleryItem,
      colors: newGalleryItem.colors.filter((color) => color.trim() !== ""),
      timestamp: new Date().toISOString(),
    }

    const updatedGallery = [galleryItem, ...galleryItems]
    setGalleryItems(updatedGallery)
    localStorage.setItem("galleryItems", JSON.stringify(updatedGallery))

    // Reset form
    setNewGalleryItem({
      name: "",
      image: "",
      description: "",
      category: "",
      price: "",
      features: [""],
      colors: [{ name: "", image: "" }],
    })
  }

  const deleteGalleryItem = (id: number) => {
    if (confirm("Are you sure you want to delete this gallery item?")) {
      const updatedGallery = galleryItems.filter((item) => item.id !== id)
      setGalleryItems(updatedGallery)
      localStorage.setItem("galleryItems", JSON.stringify(updatedGallery))
    }
  }

  const addColorField = () => {
    setNewGalleryItem((prev) => ({
      ...prev,
      colors: [...prev.colors, ""],
    }))
  }

  const updateColor = (index: number, value: string) => {
    setNewGalleryItem((prev) => ({
      ...prev,
      colors: prev.colors.map((color, i) => (i === index ? value : color)),
    }))
  }

  const removeColor = (index: number) => {
    setNewGalleryItem((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index),
    }))
  }

  const addSofaItem = () => {
    if (!newSofaItem.name || !newSofaItem.image || !newSofaItem.price) {
      alert("Please fill in name, image URL, and price")
      return
    }

    const sofaItem: SofaItem = {
      id: Date.now(),
      ...newSofaItem,
      features: newSofaItem.features.filter((feature) => feature.trim() !== ""),
      colors: newSofaItem.colors.filter((color) => color.name.trim() !== "" && color.image.trim() !== ""),
      timestamp: new Date().toISOString(),
    }

    const updatedSofas = [sofaItem, ...sofaItems]
    setSofaItems(updatedSofas)
    localStorage.setItem("sofaItems", JSON.stringify(updatedSofas))

    // Reset form
    setNewSofaItem({
      name: "",
      price: "",
      category: "",
      image: "",
      description: "",
      features: [""],
      colors: [{ name: "", image: "" }],
      showInPhotoGallery: false,
      showInSofaCollection: true,
    })
  }

  const deleteSofaItem = (id: number) => {
    if (confirm("Are you sure you want to delete this sofa item?")) {
      const updatedSofas = sofaItems.filter((item) => item.id !== id)
      setSofaItems(updatedSofas)
      localStorage.setItem("sofaItems", JSON.stringify(updatedSofas))
    }
  }

  const addFeatureField = () => {
    setNewSofaItem((prev) => ({
      ...prev,
      features: [...prev.features, ""],
    }))
  }

  const updateFeature = (index: number, value: string) => {
    setNewSofaItem((prev) => ({
      ...prev,
      features: prev.features.map((feature, i) => (i === index ? value : feature)),
    }))
  }

  const removeFeature = (index: number) => {
    setNewSofaItem((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  const addSofaColorField = () => {
    setNewSofaItem((prev) => ({
      ...prev,
      colors: [...prev.colors, { name: "", image: "" }],
    }))
  }

  const updateSofaColor = (index: number, field: "name" | "image", value: string) => {
    setNewSofaItem((prev) => ({
      ...prev,
      colors: prev.colors.map((color, i) => (i === index ? { ...color, [field]: value } : color)),
    }))
  }

  const removeSofaColor = (index: number) => {
    setNewSofaItem((prev) => ({
      ...prev,
      colors: prev.colors.filter((_, i) => i !== index),
    }))
  }

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem("v9AdminAuth", "authenticated")
      setError("")
      loadQuotations()
      loadGalleryItems()
      loadSofaItems()
    } else {
      setError("Invalid password. Please try again.")
      setPassword("")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem("v9AdminAuth")
    setPassword("")
  }

  const updateQuotationStatus = (id: number, status: "pending" | "contacted" | "completed") => {
    const updatedQuotations = quotations.map((q) => (q.id === id ? { ...q, status } : q))
    setQuotations(updatedQuotations)
    localStorage.setItem("quotations", JSON.stringify(updatedQuotations))
  }

  const deleteQuotation = (id: number) => {
    if (confirm("Are you sure you want to delete this quotation request?")) {
      const updatedQuotations = quotations.filter((q) => q.id !== id)
      setQuotations(updatedQuotations)
      localStorage.setItem("quotations", JSON.stringify(updatedQuotations))
    }
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500"
      case "contacted":
        return "bg-blue-500"
      case "completed":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const startEditingGalleryItem = (item: GalleryItem) => {
    setEditingGalleryItem(item.id)
    setEditingGalleryData({
      name: item.name || "",
      image: item.image || "",
      description: item.description || "",
      category: item.category || "",
      price: item.price || "",
      features: item.features && item.features.length > 0 ? item.features : [""],
      colors: item.colors && item.colors.length > 0 ? item.colors : [{ name: "", image: "" }],
    })
  }

  const cancelEditingGalleryItem = () => {
    setEditingGalleryItem(null)
    setEditingGalleryData({
      name: "",
      image: "",
      description: "",
      category: "",
      price: "",
      features: [""],
      colors: [{ name: "", image: "" }],
    })
  }

  const saveGalleryItemEdit = () => {
    if (!editingGalleryData) return

    const updatedGallery = galleryItems.map((item) =>
      item.id === editingGalleryItem ? { ...item, ...editingGalleryData } : item,
    )
    setGalleryItems(updatedGallery)
    localStorage.setItem("galleryItems", JSON.stringify(updatedGallery))
    setEditingGalleryItem(null)
    setEditingGalleryData({
      name: "",
      image: "",
      description: "",
      category: "",
      price: "",
      features: [""],
      colors: [{ name: "", image: "" }],
    })
  }

  const startEditingSofaItem = (item: SofaItem) => {
    setEditingSofaItem(item.id)
    setEditingSofaData({
      name: item.name || "",
      description: item.description || "",
      price: item.price || "",
      image: item.image || "",
      category: item.category || "",
      features: item.features && item.features.length > 0 ? item.features : [""],
      colors: item.colors && item.colors.length > 0 ? item.colors : [{ name: "", image: "" }],
      showInPhotoGallery: item.showInPhotoGallery,
      showInSofaCollection: item.showInSofaCollection,
    })
  }

  const cancelEditingSofaItem = () => {
    setEditingSofaItem(null)
    setEditingSofaData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      features: [""],
      colors: [{ name: "", image: "" }],
      showInPhotoGallery: false,
      showInSofaCollection: true,
    })
  }

  const saveSofaItemEdit = () => {
    if (!editingSofaData) return

    const updatedSofas = sofaItems.map((item) => (item.id === editingSofaItem ? { ...item, ...editingSofaData } : item))
    setSofaItems(updatedSofas)
    localStorage.setItem("sofaItems", JSON.stringify(updatedSofas))
    setEditingSofaItem(null)
    setEditingSofaData({
      name: "",
      description: "",
      price: "",
      image: "",
      category: "",
      features: [""],
      colors: [{ name: "", image: "" }],
      showInPhotoGallery: false,
      showInSofaCollection: true,
    })
  }

  const updateEditGalleryColor = (index: number, value: string) => {
    if (!editingGalleryData) return
    setEditingGalleryData({
      ...editingGalleryData,
      colors: editingGalleryData.colors.map((color, i) => (i === index ? value : color)),
    })
  }

  const addEditGalleryColor = () => {
    if (!editingGalleryData) return
    setEditingGalleryData({
      ...editingGalleryData,
      colors: [...editingGalleryData.colors, ""],
    })
  }

  const removeEditGalleryColor = (index: number) => {
    if (!editingGalleryData) return
    setEditingGalleryData({
      ...editingGalleryData,
      colors: editingGalleryData.colors.filter((_, i) => i !== index),
    })
  }

  const updateEditSofaFeature = (index: number, value: string) => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      features: editingSofaData.features.map((feature, i) => (i === index ? value : feature)),
    })
  }

  const addEditSofaFeature = () => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      features: [...editingSofaData.features, ""],
    })
  }

  const removeEditSofaFeature = (index: number) => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      features: editingSofaData.features.filter((_, i) => i !== index),
    })
  }

  const updateEditSofaColor = (index: number, field: "name" | "image", value: string) => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      colors: editingSofaData.colors.map((color, i) => (i === index ? { ...color, [field]: value } : color)),
    })
  }

  const addEditSofaColor = () => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      colors: [...editingSofaData.colors, { name: "", image: "" }],
    })
  }

  const removeEditSofaColor = (index: number) => {
    if (!editingSofaData) return
    setEditingSofaData({
      ...editingSofaData,
      colors: editingSofaData.colors.filter((_, i) => i !== index),
    })
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Lock className="h-8 w-8 text-primary" />
              <Sofa className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl font-[family-name:var(--font-work-sans)]">V9 Furniture Admin</CardTitle>
            <CardDescription>Enter the admin password to access the quotation management panel</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Admin Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  onKeyPress={(e) => e.key === "Enter" && handleLogin()}
                  className="border-slate-300 border"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            {error && <div className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</div>}
            <Button onClick={handleLogin} className="w-full">
              Access Admin Panel
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header style={{ backgroundColor: "#222831" }} className="border-b border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Sofa className="h-8 w-8" style={{ color: "#00ADB5" }} />
              <div>
                <h1 className="text-2xl font-bold text-white font-[family-name:var(--font-oxygen)]">
                  V9 Furniture - Admin Panel
                </h1>
                <p className="text-sm text-gray-300">Manage Quotation Requests & Collections</p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="hidden md:flex items-center space-x-6 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Phone className="h-4 w-4" style={{ color: "#00ADB5" }} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-4 w-4" style={{ color: "#00ADB5" }} />
                  <span>info@v9furniture.com</span>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={handleLogout}
                className="text-gray-300 border-gray-600 hover:bg-gray-800 bg-transparent"
                style={{ backgroundColor: "#00ADB5" }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="collection" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="quotations" className="data-[state=active]:bg-gray-400 data-[state=active]:text-white">
              Quotation Requests
            </TabsTrigger>
            <TabsTrigger value="collection" className="data-[state=active]:bg-gray-400 data-[state=active]:text-white">
              Sofa Collection Management
            </TabsTrigger>
          </TabsList>

          <TabsContent value="quotations" className="mt-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4 font-[family-name:var(--font-work-sans)]">
                Quotation Requests
              </h2>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <span>Pending ({quotations.filter((q) => q.status === "pending").length})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span>Contacted ({quotations.filter((q) => q.status === "contacted").length})</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span>Completed ({quotations.filter((q) => q.status === "completed").length})</span>
                </div>
              </div>
            </div>

            {quotations.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Sofa className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2 text-slate-600">No Quotation Requests Yet</h3>
                  <p className="text-muted-foreground">
                    When customers submit quotation requests, they will appear here.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {quotations.map((quotation) => (
                  <Card key={quotation.id} className="overflow-hidden">
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-4">
                          <img
                            src={quotation.sofa.image || "/placeholder.svg"}
                            alt={quotation.sofa.name}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div>
                            <CardTitle className="text-xl font-[family-name:var(--font-work-sans)]">
                              {quotation.sofa.name}
                            </CardTitle>
                            <CardDescription className="flex items-center space-x-2 mt-1">
                              <Calendar className="h-4 w-4" />
                              <span>{formatDate(quotation.timestamp)}</span>
                            </CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${getStatusColor(quotation.status)} text-white`}>
                            {quotation.status.charAt(0).toUpperCase() + quotation.status.slice(1)}
                          </Badge>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteQuotation(quotation.id)}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{quotation.customerName}</p>
                            <p className="text-xs text-muted-foreground">Customer Name</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{quotation.whatsappNumber}</p>
                            <p className="text-xs text-muted-foreground">WhatsApp</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Fabric className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{quotation.selectedFabric}</p>
                            <p className="text-xs text-muted-foreground">Fabric</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Palette className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="text-sm font-medium">{quotation.selectedColor}</p>
                            <p className="text-xs text-muted-foreground">Color</p>
                          </div>
                        </div>
                      </div>

                      {quotation.additionalNotes && (
                        <div className="flex items-start space-x-2">
                          <MessageSquare className="h-4 w-4 text-muted-foreground mt-1" />
                          <div>
                            <p className="text-sm font-medium mb-1">Additional Notes:</p>
                            <p className="text-sm text-muted-foreground">{quotation.additionalNotes}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center space-x-2 pt-4 border-t border-border">
                        <span className="text-sm text-muted-foreground">Status:</span>
                        <div className="flex space-x-2">
                          <Button
                            variant={quotation.status === "pending" ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateQuotationStatus(quotation.id, "pending")}
                            className="focus:ring-2 focus:ring-[#00ADB5] focus:ring-offset-2 focus:bg-[#00ADB5] focus:text-white"
                          >
                            Pending
                          </Button>
                          <Button
                            variant={quotation.status === "contacted" ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateQuotationStatus(quotation.id, "contacted")}
                            className="focus:ring-2 focus:ring-[#00ADB5] focus:ring-offset-2 focus:bg-[#00ADB5] focus:text-white"
                          >
                            Contacted
                          </Button>
                          <Button
                            variant={quotation.status === "completed" ? "default" : "outline"}
                            size="sm"
                            onClick={() => updateQuotationStatus(quotation.id, "completed")}
                            className="focus:ring-2 focus:ring-[#00ADB5] focus:ring-offset-2 focus:bg-[#00ADB5] focus:text-white"
                          >
                            Completed
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="collection" className="mt-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4 font-[family-name:var(--font-work-sans)]">
                Sofa Collection Management
              </h2>
              <p className="text-muted-foreground">
                Add and manage items for both photo gallery and sofa collection sections
              </p>
            </div>

            {/* Add New Sofa Item Form */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>Add New Sofa Item</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sofa-name">Sofa Name</Label>
                    <Input
                      id="sofa-name"
                      value={newSofaItem.name}
                      onChange={(e) => setNewSofaItem((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Luxury Sectional Sofa"
                      className="border-slate-300 border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sofa-price">Price</Label>
                    <Input
                      id="sofa-price"
                      value={newSofaItem.price}
                      onChange={(e) => setNewSofaItem((prev) => ({ ...prev, price: e.target.value }))}
                      placeholder="e.g., ₹89,999"
                      className="border-slate-300 border"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sofa-category">Category</Label>
                    <Input
                      id="sofa-category"
                      value={newSofaItem.category}
                      onChange={(e) => setNewSofaItem((prev) => ({ ...prev, category: e.target.value }))}
                      placeholder="e.g., Sectional, Recliner, 3-Seater"
                      className="border-slate-300 border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sofa-image">Main Image URL</Label>
                    <Input
                      id="sofa-image"
                      value={newSofaItem.image}
                      onChange={(e) => setNewSofaItem((prev) => ({ ...prev, image: e.target.value }))}
                      placeholder="https://example.com/sofa-image.jpg"
                      className="border-slate-300 border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="sofa-description">Description</Label>
                  <Textarea
                    id="sofa-description"
                    value={newSofaItem.description}
                    onChange={(e) => setNewSofaItem((prev) => ({ ...prev, description: e.target.value }))}
                    placeholder="Detailed description of the sofa"
                    rows={3}
                    className="border-slate-300 border"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Display Sections</Label>
                  <div className="flex space-x-4">
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="show-photo-gallery"
                        checked={newSofaItem.showInPhotoGallery}
                        onChange={(e) => setNewSofaItem((prev) => ({ ...prev, showInPhotoGallery: e.target.checked }))}
                        className="rounded border-slate-300"
                      />
                      <Label htmlFor="show-photo-gallery" className="text-sm">
                        Photo Gallery
                      </Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="show-sofa-collection"
                        checked={newSofaItem.showInSofaCollection}
                        onChange={(e) =>
                          setNewSofaItem((prev) => ({ ...prev, showInSofaCollection: e.target.checked }))
                        }
                        className="rounded border-slate-300"
                      />
                      <Label htmlFor="show-sofa-collection" className="text-sm">
                        Sofa Collection
                      </Label>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Features</Label>
                  {newSofaItem.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <Input
                        value={feature}
                        onChange={(e) => updateFeature(index, e.target.value)}
                        placeholder="e.g., Premium Fabric, Ergonomic Design"
                        className="flex-1 border-slate-300 border"
                      />
                      {newSofaItem.features.length > 1 && (
                        <Button type="button" variant="outline" size="sm" onClick={() => removeFeature(index)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addFeatureField}
                    className="mt-2 bg-transparent"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Feature
                  </Button>
                </div>

                <div className="space-y-2">
                  <Label>Color Variants</Label>
                  {newSofaItem.colors.map((color, index) => (
                    <div key={index} className="grid grid-cols-2 gap-2">
                      <Input
                        value={color.name}
                        onChange={(e) => updateSofaColor(index, "name", e.target.value)}
                        placeholder="Color name (e.g., Brown)"
                        className="border-slate-300 border"
                      />
                      <div className="flex items-center space-x-2">
                        <Input
                          value={color.image}
                          onChange={(e) => updateSofaColor(index, "image", e.target.value)}
                          placeholder="Color variant image URL"
                          className="flex-1 border-slate-300 border"
                        />
                        {newSofaItem.colors.length > 1 && (
                          <Button type="button" variant="outline" size="sm" onClick={() => removeSofaColor(index)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addSofaColorField}
                    className="mt-2 bg-transparent"
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Color Variant
                  </Button>
                </div>

                <Button onClick={addSofaItem} className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Add Item
                </Button>
              </CardContent>
            </Card>

            {/* Sofa Collection Items List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Current Collection Items ({sofaItems.length})</h3>
              {sofaItems.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Sofa className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2 text-slate-600">No Collection Items Yet</h3>
                    <p className="text-muted-foreground">Add items to the sofa collection using the form above.</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {sofaItems.map((item) => (
                    <Card key={item.id} className="overflow-hidden leading-7 font-bold">
                      {editingSofaItem === item.id && editingSofaData ? (
                        <div className="p-3 space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <Label className="text-sm">Sofa Name</Label>
                              <Input
                                value={editingSofaData.name}
                                onChange={(e) => setEditingSofaData({ ...editingSofaData, name: e.target.value })}
                                className="text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Price</Label>
                              <Input
                                value={editingSofaData.price}
                                onChange={(e) => setEditingSofaData({ ...editingSofaData, price: e.target.value })}
                                className="text-sm"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-2">
                              <Label className="text-sm">Category</Label>
                              <Input
                                value={editingSofaData.category}
                                onChange={(e) => setEditingSofaData({ ...editingSofaData, category: e.target.value })}
                                className="text-sm"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label className="text-sm">Image URL</Label>
                              <Input
                                value={editingSofaData.image}
                                onChange={(e) => setEditingSofaData({ ...editingSofaData, image: e.target.value })}
                                className="text-sm"
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Description</Label>
                            <Textarea
                              value={editingSofaData.description}
                              onChange={(e) => setEditingSofaData({ ...editingSofaData, description: e.target.value })}
                              rows={2}
                              className="text-sm"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Features</Label>
                            {editingSofaData.features.map((feature, index) => (
                              <div key={index} className="flex items-center space-x-2">
                                <Input
                                  value={feature}
                                  onChange={(e) => updateEditSofaFeature(index, e.target.value)}
                                  className="flex-1 text-sm"
                                />
                                {editingSofaData.features.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => removeEditSofaFeature(index)}
                                  >
                                    <Trash2 className="h-3 w-3" />
                                  </Button>
                                )}
                              </div>
                            ))}
                            <Button type="button" variant="outline" size="sm" onClick={addEditSofaFeature}>
                              <Plus className="h-3 w-3 mr-1" />
                              Add Feature
                            </Button>
                          </div>
                          <div className="space-y-2">
                            <Label className="text-sm">Color Variants</Label>
                            {editingSofaData.colors.map((color, index) => (
                              <div key={index} className="grid grid-cols-2 gap-2">
                                <Input
                                  value={color.name}
                                  onChange={(e) => updateEditSofaColor(index, "name", e.target.value)}
                                  placeholder="Color name"
                                  className="text-sm"
                                />
                                <div className="flex items-center space-x-2">
                                  <Input
                                    value={color.image}
                                    onChange={(e) => updateEditSofaColor(index, "image", e.target.value)}
                                    placeholder="Image URL"
                                    className="flex-1 text-sm"
                                  />
                                  {editingSofaData.colors.length > 1 && (
                                    <Button
                                      type="button"
                                      variant="outline"
                                      size="sm"
                                      onClick={() => removeEditSofaColor(index)}
                                    >
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  )}
                                </div>
                              </div>
                            ))}
                            <Button type="button" variant="outline" size="sm" onClick={addEditSofaColor}>
                              <Plus className="h-3 w-3 mr-1" />
                              Add Color Variant
                            </Button>
                          </div>
                          <div className="flex space-x-2">
                            <Button onClick={saveSofaItemEdit} className="flex-1 text-sm">
                              <Save className="h-3 w-3 mr-1" />
                              Save
                            </Button>
                            <Button
                              variant="outline"
                              onClick={cancelEditingSofaItem}
                              className="flex-1 bg-transparent text-sm"
                            >
                              <X className="h-3 w-3 mr-1" />
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="relative">
                            <img
                              src={item.image || "/placeholder.svg"}
                              alt={item.name}
                              className="w-full h-32 object-cover"
                            />
                            <div className="absolute top-2 right-2 flex space-x-1">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => startEditingSofaItem(item)}
                                className="focus:ring-2 focus:ring-[#00ADB5] focus:ring-offset-2 focus:bg-[#00ADB5] focus:text-white"
                              >
                                <Edit className="h-3 w-3" />
                              </Button>
                              <Button
                                variant="destructive"
                                size="sm"
                                onClick={() => deleteSofaItem(item.id)}
                                className="focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:bg-red-600 focus:text-white"
                              >
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                            <Badge className="absolute bottom-2 left-2 bg-primary text-primary-foreground text-xs">
                              {item.price}
                            </Badge>
                          </div>
                          <CardContent className="p-3">
                            <div className="flex items-start justify-between mb-2">
                              <h4 className="font-semibold text-base">{item.name}</h4>
                              {item.category && (
                                <Badge variant="secondary" className="text-xs">
                                  {item.category}
                                </Badge>
                              )}
                            </div>

                            {item.description && (
                              <p className="text-xs text-muted-foreground mb-2">{item.description}</p>
                            )}

                            {item.features.length > 0 && (
                              <div className="mb-2">
                                <p className="text-xs font-medium mb-1">Features:</p>
                                <div className="flex flex-wrap gap-1">
                                  {item.features.map((feature, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {feature}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}

                            {item.colors.length > 0 && (
                              <div className="mb-2">
                                <p className="text-xs font-medium mb-1">Available Colors:</p>
                                <div className="flex flex-wrap gap-1">
                                  {item.colors.map((color, index) => (
                                    <Badge key={index} variant="outline" className="text-xs">
                                      {color.name}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="mb-2">
                              <p className="text-xs font-medium mb-1">Display Sections:</p>
                              <div className="flex flex-wrap gap-1">
                                {item.showInPhotoGallery && (
                                  <Badge variant="outline" className="text-xs bg-blue-50">
                                    Photo Gallery
                                  </Badge>
                                )}
                                {item.showInSofaCollection && (
                                  <Badge variant="outline" className="text-xs bg-green-50">
                                    Sofa Collection
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <p className="text-xs text-muted-foreground">Added: {formatDate(item.timestamp)}</p>
                          </CardContent>
                        </>
                      )}
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
