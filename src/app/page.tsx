"use client";
import Image from "next/image";
import HomeBackground from "./components/home";
import logoFull from "@/assets/images/logo-full.svg";
import iconUpload from "@/assets/images/icon-upload.svg";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useGlobalContext } from "./context/GlobalContext";
import { FormData } from "./types";

const formSchema = z.object({
  fileUpload: z.instanceof(File, { message: "You need to add an image." }),
  name: z.string().min(1, { message: "Please enter your name." }),
  email: z.string().min(1, { message: "Please enter your email." }),
  userGithub: z.string().min(1, { message: "Please enter your GitHub." }),
});

export default function Home() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      fileUpload: undefined,
      name: "",
      email: "",
      userGithub: "",
    },
  });
  const { setData } = useGlobalContext();
  const [preview, setPreview] = useState<string | null>(null);
  const router = useRouter();

  function handleSubmit(dataInfo: FormData) {
    setData(dataInfo);
    router.push("/ticket");
  }
  return (
    <HomeBackground>
      <div className="flex flex-col items-center font-inconsolata w-[1440px] h-screen justify-center ">
        <div className="text-blue-50 flex flex-col h-1/4 items-center justify-evenly ">
          <Image src={logoFull} alt="logo" />
          <h1 className="text-4xl text-center flex font-bold ">
            Your Jorney to Coding Conf <br />
            2025 Start Here!
          </h1>
          <p className="font-inconsolata text-gray-300">
            Secure your spot at next years biggest coding conference
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="">
            <div className="w-[400px] bg">
              <FormField
                control={form.control}
                name="fileUpload"
                render={({ field }) => (
                  <FormItem>
                    <h2 className=" font-semibold mb-2 text-blue-50">
                      Upload Avatar
                    </h2>
                    <FormLabel
                      htmlFor="file-upload"
                      className={cn(
                        "flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer transition hover:bg-white/10 ",
                        "w-full text-center "
                      )}
                    >
                      <div className="w-14 flex justify-center">
                        {!preview ? (
                          <Image
                            src={iconUpload}
                            alt="Upload Icon"
                            className="w-12 h-12 mb-2 opacity-70"
                          />
                        ) : (
                          <img
                            src={preview}
                            alt="Preview"
                            className="w-12 h-12 mb-2 rounded object-cover"
                          />
                        )}
                      </div>
                      <p className="text-sm text-gray-500">
                        Drag and drop or click to upload
                      </p>
                    </FormLabel>
                    <FormControl>
                      <Input
                        id="file-upload"
                        type="file"
                        accept="image/png, image/jpeg"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            field.onChange(file);
                            setPreview(URL.createObjectURL(file));
                          }
                        }}
                        onBlur={field.onBlur}
                        name={field.name}
                        ref={field.ref}
                      />
                    </FormControl>
                    {!form.formState.errors.fileUpload && (
                      <FormDescription className="text-gray-400">
                        Upload your photo (JPG or PNG, max size: 500KB)
                      </FormDescription>
                    )}
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4 mt-6 text-blue-50">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="Enter your name"
                        className="w-[400px] h-12 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4 mt-6 text-blue-50">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="example@email.com"
                        className="w-[400px] h-12 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="flex flex-col gap-4 mt-6 text-blue-50">
              <FormField
                control={form.control}
                name="userGithub"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>GitHub Username</FormLabel>
                    <FormControl>
                      <Input
                        type="text"
                        placeholder="@yourUsername"
                        className="w-[400px] h-12 text-base"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button
              variant="outline"
              className="bg-amber-700 border-0 cursor-pointer w-[400px] h-12 mt-6"
            >
              Generate My Ticket
            </Button>
          </form>
        </Form>
      </div>
    </HomeBackground>
  );
}
