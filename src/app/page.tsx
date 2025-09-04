"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface MenuItem {
  name: string;
  price: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  image: string;
}

const menuItems: MenuItem[] = [
  {
    name: "Samouli (stuffed in bread)",
    price: 35,
    calories: 280,
    protein: 14,
    carbs: 30,
    fat: 8,
    image: "/shawarma-samouli.jpg"
  },
  {
    name: "Labnani (stuffed in roti)",
    price: 50,
    calories: 340,
    protein: 18,
    carbs: 35,
    fat: 11,
    image: "/shawarma-labnani.jpg"
  },
  {
    name: "Khaboos (stuffed in naan)",
    price: 60,
    calories: 370,
    protein: 20,
    carbs: 38,
    fat: 12,
    image: "/shawarma-khaboos.jpg"
  },
  {
    name: "Open Shawarma",
    price: 120,
    calories: 500,
    protein: 28,
    carbs: 42,
    fat: 16,
    image: "/shawarma-open.jpg"
  }
];

export default function Home() {
  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent("Hi! I'd like to place an order from Turkish Doner.");
    window.open(`https://wa.me/919033666205?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#FFFEFE]">
      {/* Header */}
      <header className="pt-12 pb-8 px-4 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-3">
          Turkish Doner
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light">
          Authentic Middle Eastern Flavours
        </p>
      </header>

      {/* Menu Section */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Our Menu
          </h2>
          <p className="text-gray-600 text-lg">
            Fresh ingredients, authentic recipes, unforgettable taste
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-square overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {item.name}
                  </h3>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    ₹{item.price}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <span className="font-medium">{item.calories} kcal</span>
                  </div>
                  
                  <Separator className="my-3" />
                  
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="text-center">
                      <div className="font-medium text-gray-900">Protein</div>
                      <div className="text-gray-600">{item.protein}g</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-gray-900">Carbs</div>
                      <div className="text-gray-600">{item.carbs}g</div>
                    </div>
                    <div className="text-center">
                      <div className="font-medium text-gray-900">Fat</div>
                      <div className="text-gray-600">{item.fat}g</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-8">
            Ready to Order?
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Get your authentic Turkish doner delivered or visit us today
          </p>
          
          <div className="flex justify-center">
            <Button 
              onClick={handleWhatsAppOrder}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg font-medium"
              size="lg"
            >
              Order on WhatsApp
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="mb-4">
            <h3 className="text-xl font-semibold mb-2">Turkish Doner</h3>
            <p className="text-gray-300">Authentic Middle Eastern Flavours</p>
          </div>
          
          <Separator className="bg-gray-700 mb-6" />
          
          <div className="text-gray-300">
            <p className="text-lg">
              <span className="font-medium">Opening Hours:</span> 4 PM – 11 PM Everyday
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}