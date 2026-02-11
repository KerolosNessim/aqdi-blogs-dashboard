"use client";
import * as React from "react";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import Image from "next/image";

type Status = "published" | "draft" | "scheduled";

const schema = z
  .object({
    title: z.string().min(3, "العنوان يكون 3 حروف على الأقل"),
    description: z.string().min(20, "الوصف يكون أطول (20 حرف+)"),
    image: z
      .any()
      .optional()
      .refine((file) => !file || file instanceof File, "الصورة غير صحيحة"),
    status: z.enum(["published", "draft", "scheduled"]),
    categoryId: z.string().min(1, "اختار القسم"),
    publishAt: z.date().optional(),

    seoTitle: z
      .string()
      .max(70, "عنوان الميتا يفضل ≤ 70 حرف")
      .optional()
      .or(z.literal("")),
    seoDescription: z
      .string()
      .max(160, "وصف الميتا يفضل ≤ 160 حرف")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((val, ctx) => {
    if (val.status === "scheduled" && !val.publishAt) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "لازم تختاري تاريخ الجدولة",
        path: ["publishAt"],
      });
    }
  });

export type AddArticleValues = z.infer<typeof schema>;

export function AddArticleForm() {
  const form = useForm<AddArticleValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      status: "published",
      categoryId: "",
      publishAt: undefined,
      seoTitle: "",
      seoDescription: "",
      image: undefined,
    },
    mode: "onChange",
  });

  const status = form.watch("status");
  const [imagePreview, setImagePreview] = React.useState<string | null>(null);

  function onSubmit(values: AddArticleValues) {
    // مثال إرسال للباك اند: FormData عشان الصورة
    const fd = new FormData();
    fd.append("title", values.title);
    fd.append("description", values.description);
    fd.append("status", values.status);
    fd.append("categoryId", values.categoryId);
    if (values.publishAt)
      fd.append("publishAt", values.publishAt.toISOString());
    if (values.seoTitle) fd.append("seoTitle", values.seoTitle);
    if (values.seoDescription)
      fd.append("seoDescription", values.seoDescription);
    if (values.image) fd.append("image", values.image);

    console.log("READY:", values);
    // fetch("/api/articles", { method: "POST", body: fd })
  }

  const categories = [
    { id: "1", name: "أخبار" },
    { id: "2", name: "مقالات" },
    { id: "3", name: "تقارير" },
  ];

  React.useEffect(() => {
    if (status !== "scheduled") {
      form.setValue("publishAt", undefined);
      form.clearErrors("publishAt");
    }
  }, [status, form]);

  return (
    <div className="text-main">
      <h1 className="text-2xl font-bold mb-6">إضافة مقالات</h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* تفاصيل المقال */}
          <div className="rounded-lg border border-main/50 p-6 space-y-6">
            {/* العنوان */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>العنوان *</FormLabel>
                  <FormControl>
                    <Input placeholder="اكتبي عنوان المقال" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* الوصف (هنا Textarea كبداية — ولو عايزة Rich Editor هنحوله في خطوة 6) */}
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>الوصف *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="اكتبي وصف/محتوى المقال..."
                      className="min-h-40"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* الصورة */}
            <FormField
              control={form.control}
              name="image"
              render={() => (
                <FormItem>
                  <FormLabel>الصورة</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        form.setValue("image", file);
                        form.clearErrors("image");

                        if (file) {
                          const url = URL.createObjectURL(file);
                          setImagePreview(url);
                        } else {
                          setImagePreview(null);
                        }
                      }}
                    />
                  </FormControl>

                  {imagePreview ? (
                    <Image
                      src={imagePreview}
                      alt="preview"
                      className="mt-3 h-80 w-full rounded-md object-contain border"
                      width={192}
                      height={128}
                    />
                  ) : null}

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* الحالة + القسم */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              {/* القسم */}
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>القسم *</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger className="w-full">
                          <SelectValue placeholder="اختر" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((c) => (
                          <SelectItem key={c.id} value={c.id}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              {/* الحالة */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>الحالة</FormLabel>
                    <FormControl>
                      <RadioGroup
                        value={field.value}
                        onValueChange={(v) => field.onChange(v as Status)}
                        className="flex gap-6"
                      >
                        <label className="flex items-center gap-2">
                          <RadioGroupItem value="published" />
                          نشر
                        </label>
                        <label className="flex items-center gap-2">
                          <RadioGroupItem value="draft" />
                          مسودة
                        </label>
                        <label className="flex items-center gap-2">
                          <RadioGroupItem value="scheduled" />
                          مجدول
                        </label>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* لو مجدول -> تاريخ */}
            {status === "scheduled" ? (
              <FormField
                control={form.control}
                name="publishAt"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>تاريخ الجدولة *</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            type="button"
                            variant="outline"
                            className="justify-start w-1/2"
                          >
                            {field.value
                              ? format(field.value, "yyyy-MM-dd")
                              : "اختاري تاريخ"}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={(d) => field.onChange(d ?? undefined)}
                          initialFocus
                          className="w-full"
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ) : null}
          </div>

          {/* SEO */}
          <div className="rounded-lg border border-main/50 p-6 space-y-6">
            <h2 className="font-semibold">تهيئة محركات البحث (SEO)</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
              <FormField
                control={form.control}
                name="seoTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>عنوان الميتا</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="عنوان يظهر في نتائج البحث"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="seoDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>وصف الميتا</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="وصف مختصر للمقال"
                        className="min-h-20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* أزرار */}
          <div className="flex gap-3 justify-end">
            <Button type="submit" className="bg-main">
              إضافة
            </Button>
            <Button type="button" variant="destructive">
              إلغاء
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={async () => {
                const ok = await form.trigger();
                if (!ok) return;
                const values = form.getValues();
                // ابعتي values هنا
                console.log("ADD & CONTINUE:", values);
                form.reset();
              }}
            >
              إضافة وبدء إضافة المزيد
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
