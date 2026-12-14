"use client";

import Form from "next/form";
import { useState } from "react";
import { TextInput } from "@astryxdesign/core/TextInput";

interface SearchFieldProps {
  width?: string | number;
  hasAutoFocus?: boolean;
  onSubmit?: () => void;
}

/** Busca de produtos: envia ?title= para /shop (funciona mesmo sem JavaScript). */
export default function SearchField({ width = "100%", hasAutoFocus, onSubmit }: SearchFieldProps) {
  const [value, setValue] = useState("");

  return (
    <Form action="/shop" role="search" onSubmit={onSubmit} className="w-full">
      <TextInput
        type="search"
        label="Buscar produtos"
        isLabelHidden
        htmlName="title"
        value={value}
        onChange={setValue}
        placeholder="Buscar iPhone, perfumes, notebooks..."
        startIcon="search"
        enterKeyHint="search"
        autoComplete="off"
        hasClear
        hasAutoFocus={hasAutoFocus}
        width={width}
      />
    </Form>
  );
}
