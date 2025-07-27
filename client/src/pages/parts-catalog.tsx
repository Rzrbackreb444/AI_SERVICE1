import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, ShoppingCart, Package, Truck, CheckCircle, Clock, Star, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Part {
  id: string;
  name: string;
  partNumber: string;
  price: number;
  supplier: string;
  inStock: boolean;
  quantity: number;
  description: string;
  brand: string;
  compatibility: string[];
  imageUrl: string;
  warrantyMonths: number;
  supplierInfo: {
    name: string;
    rating: number;
    location: string;
    shippingTime: string;
  };
  features: string[];
  installation: string;
  urgency: string;
}

export default function PartsCatalog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSupplier, setSelectedSupplier] = useState("all");
  const [cart, setCart] = useState<{[key: string]: number}>({});
  const { toast } = useToast();

  const { data: partsData, isLoading } = useQuery({
    queryKey: ["/api/parts/search"],
    queryFn: async () => {
      const params = new URLSearchParams();
      params.append('query', searchQuery);
      if (selectedSupplier !== 'all') {
        params.append('supplier', selectedSupplier);
      }
      const response = await fetch(`/api/parts/search?${params}`);
      if (!response.ok) throw new Error('Failed to search parts');
      return response.json();
    },
    enabled: searchQuery.length > 2,
  });

  const addToCart = (partId: string) => {
    setCart(prev => ({
      ...prev,
      [partId]: (prev[partId] || 0) + 1
    }));
    toast({
      title: "Added to Cart",
      description: "Part added to your order",
    });
  };

  const suppliers = [
    "Dextronics", "Continental Girbau", "Alliance Laundry", "PartsIPS", 
    "PartsTown", "Electrolux Professional", "Wascomat", "Milnor"
  ];

  const brands = [
    "Speed Queen", "Dexter", "Continental Girbau", "Huebsch", "IPSO",
    "Electrolux Professional", "Wascomat", "Milnor", "UniMac", "Primus",
    "Maytag Commercial", "Whirlpool Commercial", "LG Commercial", "Samsung Commercial"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
            className="text-blue-400 hover:text-blue-300 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Service Guy AI
          </Button>
          
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mr-4">
                <Package className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold">Commercial Laundry Parts</h1>
                <p className="text-blue-300 text-lg">Find OEM & Compatible Parts for All Brands</p>
              </div>
            </div>
            
            <div className="flex justify-center space-x-4 mb-6">
              <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
                <CheckCircle className="w-3 h-3 mr-1" />
                14 Major Brands
              </Badge>
              <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/30">
                <Package className="w-3 h-3 mr-1" />
                8 Suppliers
              </Badge>
              <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                <Truck className="w-3 h-3 mr-1" />
                Fast Shipping
              </Badge>
            </div>
          </div>

          {/* Search Interface */}
          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <Input
                      placeholder="Search by part name, number, or equipment model..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-slate-700 border-slate-600 text-white"
                    />
                  </div>
                </div>
                <Select value={selectedSupplier} onValueChange={setSelectedSupplier}>
                  <SelectTrigger className="bg-slate-700 border-slate-600 text-white">
                    <SelectValue placeholder="All Suppliers" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Suppliers</SelectItem>
                    {suppliers.map((supplier) => (
                      <SelectItem key={supplier} value={supplier}>
                        {supplier}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              {/* Quick Brand Filters */}
              <div className="mt-4">
                <p className="text-sm text-gray-400 mb-2">Popular Brands:</p>
                <div className="flex flex-wrap gap-2">
                  {brands.slice(0, 8).map((brand) => (
                    <Button
                      key={brand}
                      variant="outline"
                      size="sm"
                      onClick={() => setSearchQuery(brand)}
                      className="border-slate-600 text-gray-300 hover:border-amber-500"
                    >
                      {brand}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Results */}
        {searchQuery.length > 2 && (
          <div>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="animate-spin w-8 h-8 border-4 border-amber-500 border-t-transparent rounded-full mx-auto mb-4" />
                <p className="text-gray-400">Searching across all suppliers...</p>
              </div>
            ) : (partsData as any)?.parts?.length > 0 ? (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-semibold">
                    Found {(partsData as any).totalResults} parts for "{(partsData as any).searchQuery}"
                  </h2>
                  <div className="flex items-center space-x-2">
                    <ShoppingCart className="w-5 h-5 text-amber-400" />
                    <span className="text-amber-400 font-medium">
                      {Object.values(cart).reduce((a, b) => a + b, 0)} items in cart
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {(partsData as any).parts.map((part: Part) => (
                    <Card key={part.id} className="bg-slate-800/50 border-slate-700 hover:border-amber-500/50 transition-colors">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg font-semibold text-white">
                              {part.name}
                            </CardTitle>
                            <p className="text-amber-400 font-mono text-sm">
                              {part.partNumber}
                            </p>
                          </div>
                          <Badge variant={part.inStock ? "default" : "secondary"} className={
                            part.inStock ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                          }>
                            {part.inStock ? "In Stock" : "Out of Stock"}
                          </Badge>
                        </div>
                      </CardHeader>
                      
                      <CardContent className="space-y-4">
                        <div>
                          <p className="text-gray-300 text-sm line-clamp-3">
                            {part.description}
                          </p>
                        </div>

                        <div className="flex justify-between items-center">
                          <div>
                            <span className="text-2xl font-bold text-amber-400">
                              ${part.price}
                            </span>
                            <p className="text-xs text-gray-400">
                              {part.warrantyMonths} month warranty
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-300">{part.brand}</p>
                            <p className="text-xs text-gray-400">{part.supplier}</p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-1">
                            <Star className="w-4 h-4 text-yellow-400" />
                            <span className="text-gray-300">
                              {part.supplierInfo.rating.toFixed(1)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1 text-gray-400">
                            <Truck className="w-4 h-4" />
                            <span>{part.supplierInfo.shippingTime}</span>
                          </div>
                          <Badge variant="outline" className={
                            part.urgency === "Critical Component" 
                              ? "border-red-500 text-red-300" 
                              : "border-slate-600 text-slate-300"
                          }>
                            {part.urgency}
                          </Badge>
                        </div>

                        <div>
                          <p className="text-xs text-gray-400 mb-1">Compatible Models:</p>
                          <p className="text-sm text-gray-300">
                            {part.compatibility.join(", ")}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-gray-400 mb-1">Features:</p>
                          <div className="flex flex-wrap gap-1">
                            {part.features.slice(0, 3).map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs border-slate-600 text-slate-300">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button 
                          onClick={() => addToCart(part.id)}
                          disabled={!part.inStock}
                          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {part.inStock ? "Add to Cart" : "Out of Stock"}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ) : searchQuery.length > 2 ? (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No parts found</h3>
                <p className="text-gray-400">Try searching with different keywords or part numbers</p>
              </div>
            ) : null}
          </div>
        )}

        {searchQuery.length <= 2 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Search Commercial Laundry Parts</h3>
            <p className="text-gray-400 mb-6">
              Enter at least 3 characters to search across our comprehensive parts database
            </p>
            <div className="max-w-md mx-auto">
              <p className="text-sm text-gray-500">
                Search examples: "control board", "DX123", "Speed Queen belt", "water valve"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}