"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CreditCard, Send, Info } from "lucide-react"

export default function TranscriptRequest() {
  const router = useRouter()
  const [userRole, setUserRole] = useState("")
  const [requestForm, setRequestForm] = useState({
    requestType: "",
    purpose: "",
    deliveryMethod: "",
    recipientName: "",
    recipientAddress: "",
    recipientEmail: "",
    urgency: "standard",
    additionalInfo: "",
    agreeToTerms: false,
  })

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const isAuth = localStorage.getItem("isAuthenticated")

    if (!isAuth || role !== "student") {
      router.push("/login")
      return
    }

    setUserRole(role)
  }, [router])

  if (!userRole) return null

  const transcriptTypes = [
    {
      type: "official",
      name: "Official Transcript",
      description: "Sealed, official transcript for external use",
      price: 50,
      processingTime: "5-7 business days",
    },
    {
      type: "unofficial",
      name: "Unofficial Transcript",
      description: "Digital copy for personal use",
      price: 25,
      processingTime: "1-2 business days",
    },
    {
      type: "verification",
      name: "Degree Verification",
      description: "Official verification of degree completion",
      price: 30,
      processingTime: "3-5 business days",
    },
  ]

  const deliveryOptions = [
    {
      method: "email",
      name: "Email Delivery",
      description: "Digital delivery to specified email address",
      additionalCost: 0,
    },
    {
      method: "pickup",
      name: "Campus Pickup",
      description: "Collect from Registrar's Office",
      additionalCost: 0,
    },
    {
      method: "mail",
      name: "Postal Mail",
      description: "Delivered via postal service",
      additionalCost: 15,
    },
    {
      method: "courier",
      name: "Express Courier",
      description: "Fast delivery via courier service",
      additionalCost: 35,
    },
  ]

  const selectedType = transcriptTypes.find((type) => type.type === requestForm.requestType)
  const selectedDelivery = deliveryOptions.find((option) => option.method === requestForm.deliveryMethod)
  const urgencyFee = requestForm.urgency === "urgent" ? 25 : 0
  const totalCost = (selectedType?.price || 0) + (selectedDelivery?.additionalCost || 0) + urgencyFee

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!requestForm.agreeToTerms) {
      alert("Please agree to the terms and conditions")
      return
    }
    // Handle form submission
    console.log("Transcript request submitted:", requestForm)
    alert("Transcript request submitted successfully!")
  }

  return (
    <div className="min-h-screen bg-gray-50 md:ml-64">
      <Header title="Request Transcript" userRole={userRole} />

      <main className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Request Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle>Transcript Request Form</CardTitle>
                  <CardDescription>Complete the form below to request your academic transcript</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Transcript Type */}
                    <div className="space-y-3">
                      <Label className="text-base font-medium">Transcript Type</Label>
                      <RadioGroup
                        value={requestForm.requestType}
                        onValueChange={(value) => setRequestForm({ ...requestForm, requestType: value })}
                      >
                        {transcriptTypes.map((type) => (
                          <div key={type.type} className="flex items-start space-x-3 p-4 rounded-lg border">
                            <RadioGroupItem value={type.type} id={type.type} className="mt-1" />
                            <div className="flex-1">
                              <Label htmlFor={type.type} className="font-medium cursor-pointer">
                                {type.name}
                              </Label>
                              <p className="text-sm text-muted-foreground">{type.description}</p>
                              <div className="flex justify-between items-center mt-2">
                                <span className="text-sm font-medium">${type.price}</span>
                                <span className="text-xs text-muted-foreground">{type.processingTime}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Purpose */}
                    <div className="grid gap-2">
                      <Label htmlFor="purpose">Purpose of Request</Label>
                      <Select
                        value={requestForm.purpose}
                        onValueChange={(value) => setRequestForm({ ...requestForm, purpose: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select purpose" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="job-application">Job Application</SelectItem>
                          <SelectItem value="further-studies">Further Studies</SelectItem>
                          <SelectItem value="immigration">Immigration</SelectItem>
                          <SelectItem value="professional-licensing">Professional Licensing</SelectItem>
                          <SelectItem value="personal-records">Personal Records</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Delivery Method */}
                    <div className="space-y-3">
                      <Label className="text-base font-medium">Delivery Method</Label>
                      <RadioGroup
                        value={requestForm.deliveryMethod}
                        onValueChange={(value) => setRequestForm({ ...requestForm, deliveryMethod: value })}
                      >
                        {deliveryOptions.map((option) => (
                          <div key={option.method} className="flex items-start space-x-3 p-4 rounded-lg border">
                            <RadioGroupItem value={option.method} id={option.method} className="mt-1" />
                            <div className="flex-1">
                              <Label htmlFor={option.method} className="font-medium cursor-pointer">
                                {option.name}
                              </Label>
                              <p className="text-sm text-muted-foreground">{option.description}</p>
                              {option.additionalCost > 0 && (
                                <span className="text-sm font-medium">+${option.additionalCost}</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    {/* Recipient Information */}
                    <div className="space-y-4">
                      <Label className="text-base font-medium">Recipient Information</Label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="grid gap-2">
                          <Label htmlFor="recipientName">Recipient Name</Label>
                          <Input
                            id="recipientName"
                            value={requestForm.recipientName}
                            onChange={(e) => setRequestForm({ ...requestForm, recipientName: e.target.value })}
                            placeholder="Enter recipient name"
                          />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="recipientEmail">Recipient Email</Label>
                          <Input
                            id="recipientEmail"
                            type="email"
                            value={requestForm.recipientEmail}
                            onChange={(e) => setRequestForm({ ...requestForm, recipientEmail: e.target.value })}
                            placeholder="Enter recipient email"
                          />
                        </div>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="recipientAddress">Recipient Address</Label>
                        <Textarea
                          id="recipientAddress"
                          value={requestForm.recipientAddress}
                          onChange={(e) => setRequestForm({ ...requestForm, recipientAddress: e.target.value })}
                          placeholder="Enter complete address"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Urgency */}
                    <div className="space-y-3">
                      <Label className="text-base font-medium">Processing Speed</Label>
                      <RadioGroup
                        value={requestForm.urgency}
                        onValueChange={(value) => setRequestForm({ ...requestForm, urgency: value })}
                      >
                        <div className="flex items-center space-x-3 p-4 rounded-lg border">
                          <RadioGroupItem value="standard" id="standard" />
                          <div className="flex-1">
                            <Label htmlFor="standard" className="font-medium cursor-pointer">
                              Standard Processing
                            </Label>
                            <p className="text-sm text-muted-foreground">Normal processing time</p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-3 p-4 rounded-lg border">
                          <RadioGroupItem value="urgent" id="urgent" />
                          <div className="flex-1">
                            <Label htmlFor="urgent" className="font-medium cursor-pointer">
                              Urgent Processing
                            </Label>
                            <p className="text-sm text-muted-foreground">Expedited processing (+$25)</p>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    {/* Additional Information */}
                    <div className="grid gap-2">
                      <Label htmlFor="additionalInfo">Additional Information (Optional)</Label>
                      <Textarea
                        id="additionalInfo"
                        value={requestForm.additionalInfo}
                        onChange={(e) => setRequestForm({ ...requestForm, additionalInfo: e.target.value })}
                        placeholder="Any special instructions or additional information"
                        rows={3}
                      />
                    </div>

                    {/* Terms and Conditions */}
                    <div className="flex items-start space-x-2">
                      <Checkbox
                        id="terms"
                        checked={requestForm.agreeToTerms}
                        onCheckedChange={(checked) => setRequestForm({ ...requestForm, agreeToTerms: !!checked })}
                      />
                      <Label htmlFor="terms" className="text-sm cursor-pointer">
                        I agree to the{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                          terms and conditions
                        </a>{" "}
                        and understand that transcript requests are non-refundable once processed.
                      </Label>
                    </div>

                    <Button type="submit" className="w-full" disabled={!requestForm.agreeToTerms}>
                      <Send className="w-4 h-4 mr-2" />
                      Submit Request & Proceed to Payment
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {selectedType && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm">{selectedType.name}</span>
                        <span className="text-sm font-medium">${selectedType.price}</span>
                      </div>
                    )}
                    {selectedDelivery && selectedDelivery.additionalCost > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm">{selectedDelivery.name}</span>
                        <span className="text-sm font-medium">${selectedDelivery.additionalCost}</span>
                      </div>
                    )}
                    {urgencyFee > 0 && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Urgent Processing</span>
                        <span className="text-sm font-medium">${urgencyFee}</span>
                      </div>
                    )}
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">Total</span>
                        <span className="font-bold text-lg">${totalCost}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    Important Information
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h4 className="font-medium">Processing Time</h4>
                      <p className="text-muted-foreground">
                        Standard requests take 5-7 business days. Urgent requests are processed within 1-2 business
                        days.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium">Payment</h4>
                      <p className="text-muted-foreground">
                        Payment is required before processing begins. We accept credit cards and bank transfers.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium">Delivery</h4>
                      <p className="text-muted-foreground">
                        You will receive tracking information once your transcript is ready for delivery.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Payment Methods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Credit/Debit Cards</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Bank Transfer</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span>Mobile Money</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
