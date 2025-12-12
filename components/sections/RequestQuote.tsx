"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const quoteSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  timeFrame: z.string().min(1, "Please select a time frame"),
  size: z.string().min(1, "Please select a size"),
  quantity: z.string().min(1, "Please select a quantity"),
  description: z.string().min(10, "Please describe your project (at least 10 characters)"),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function RequestQuote() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
  });

  const onSubmit = (data: QuoteFormData) => {
    console.log(data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-center mb-12 text-[#222222]" style={{ letterSpacing: "-0.02em" }}>
            REQUEST A QUOTE
          </h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  Name
                </label>
                <Input
                  {...register("name")}
                  placeholder="Enter your name"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  E-mail
                </label>
                <Input
                  {...register("email")}
                  type="email"
                  placeholder="Enter your email"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  Phone Number
                </label>
                <Input
                  {...register("phone")}
                  type="tel"
                  placeholder="Enter your phone number"
                />
                {errors.phone && (
                  <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  Time Frame
                </label>
                <Select {...register("timeFrame")}>
                  <option value="">Choose Time Frame</option>
                  <option value="1-2weeks">1-2 Weeks</option>
                  <option value="2-4weeks">2-4 Weeks</option>
                  <option value="1-2months">1-2 Months</option>
                  <option value="2+months">2+ Months</option>
                </Select>
                {errors.timeFrame && (
                  <p className="mt-1 text-sm text-red-500">{errors.timeFrame.message}</p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  Size
                </label>
                <Select {...register("size")}>
                  <option value="">Choose Size</option>
                  <option value="small">Small</option>
                  <option value="medium">Medium</option>
                  <option value="large">Large</option>
                  <option value="xlarge">Extra Large</option>
                </Select>
                {errors.size && (
                  <p className="mt-1 text-sm text-red-500">{errors.size.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#222222] mb-2">
                  Quantity
                </label>
                <Select {...register("quantity")}>
                  <option value="">Choose Quantity</option>
                  <option value="1">1</option>
                  <option value="2-5">2-5</option>
                  <option value="6-10">6-10</option>
                  <option value="10+">10+</option>
                </Select>
                {errors.quantity && (
                  <p className="mt-1 text-sm text-red-500">{errors.quantity.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#222222] mb-2">
                Please Describe Your Project
              </label>
              <Textarea
                {...register("description")}
                placeholder="Choose a project type"
                className="min-h-[120px]"
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>
              )}
            </div>

            <p className="text-sm text-center text-gray-600">
              By submitting this form you agree to our{" "}
              <a href="#" className="text-[#1959AC] hover:underline">Terms of Service</a> and{" "}
              <a href="#" className="text-[#1959AC] hover:underline">Privacy Policy</a>
            </p>

            <div className="flex justify-center">
              <Button
                type="submit"
                className="bg-[#1959AC] hover:bg-[#0546D2] text-white px-8"
              >
                Lorem ipsum <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {isSubmitted && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center p-4 bg-green-50 text-green-700 rounded-md"
              >
                Thank you! Your quote request has been submitted successfully.
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

