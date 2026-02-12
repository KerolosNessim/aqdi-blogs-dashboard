"use client";

import * as React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form";

const schema = z.object({
  pageTitle: z
    .string()
    .min(3, "عنوان الصفحة يجب ان  يكون 3 حروف على الأقل")
    .max(80, "عنوان الصفحة طويل قوي (الأفضل ≤ 80 حرف)"),
  metaTitle: z
    .string()
    .min(3, "Meta Title يجب ان  يكون 3 حروف على الأقل")
    .max(70, "Meta Title الأفضل ≤ 70 حرف"),
  metaDescription: z
    .string()
    .min(10, "Meta Description يجب ان  يكون 10 حروف على الأقل")
    .max(160, "Meta Description الأفضل ≤ 160 حرف"),
});

export type BlogPageSettingsValues = z.infer<typeof schema>;

export function BlogPageSettingsForm() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [serverMsg, setServerMsg] = React.useState<string | null>(null);

  const form = useForm<BlogPageSettingsValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      pageTitle: "",
      metaTitle: "",
      metaDescription: "",
    },
    mode: "onChange",
  });

  async function onSubmit(values: BlogPageSettingsValues) {
    setServerMsg(null);
    setIsLoading(true);
  }

  return (
    <Card className="w-full shadow-none border-none text-main">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">إعدادات صفحة المدونة</CardTitle>
      </CardHeader>

      <CardContent className="space-y-6 py-4 border-main/50 border rounded-lg">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* عنوان الصفحة */}
            <div className="space-y-4">
              <h3 className="text-right font-semibold">العنوان</h3>

              <FormField
                control={form.control}
                name="pageTitle"
                render={({ field }) => (
                  <FormItem className="text-right">
                    <FormLabel>عنوان الصفحة</FormLabel>
                    <FormControl>
                      <Input placeholder="مثال: المدونة" {...field} />
                    </FormControl>
                    <FormDescription>
                      العنوان في أعلى صفحة المدونة.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Separator />

            {/* الميتا */}
            <div className="space-y-4">
              <h3 className="text-right font-semibold">
                الجزء الخاص بالميتا (SEO)
              </h3>

              <FormField
                control={form.control}
                name="metaTitle"
                render={({ field }) => (
                  <FormItem className="text-right">
                    <FormLabel>Meta Title</FormLabel>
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
                name="metaDescription"
                render={({ field }) => (
                  <FormItem className="text-right">
                    <FormLabel>Meta Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="وصف مختصر يظهر تحت العنوان في جوجل"
                        className="min-h-28"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

            </div>

            {/* رسائل */}
            {serverMsg ? (
              <div className="rounded-md border p-3 text-sm text-right">
                {serverMsg}
              </div>
            ) : null}

            {/* أزرار */}
            <div className="flex items-center justify-end gap-3">
              <Button
                type="button"
                variant="secondary"
                onClick={() => form.reset()}
                disabled={isLoading}
              >
                رجوع للقيم الأصلية
              </Button>

              <Button type="submit" disabled={isLoading}>
                {isLoading ? "جارٍ الحفظ..." : "حفظ"}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
