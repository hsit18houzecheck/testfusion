"use client";
import { builder, Builder } from "@builder.io/react";
import Card from "./components/Card";
import Counter from "./components/Counter/Counter";
import Footer from "./components/Footer/Client";
import Navbar from "./components/Navbar/Client";

builder.init(process.env.NEXT_PUBLIC_BUILDER_API_KEY!);

Builder.registerComponent(Counter, {
  name: "Counter",
  inputs: [
    {
      name: "initialCount",
      type: "number",
    },
  ],
});

Builder.registerComponent(Card, {
  name: "Card",
  inputs: [
    {
      name: "title",
      type: "string",
    },
    {
      name: "description",
      type: "string",
    },
  ],
});

Builder.registerComponent(Footer, {
  name: "Footer",
  inputs: [
    {
      name: "brand",
      type: "string",
    },
    {
      name: "officeHours",
      type: "string",
    },
    {
      name: "contactUs",
      type: "string",
    },
    {
      name: "linkGroups",
      type: "array",
      subFields: [
        {
          name: "label",
          type: "string",
        },
        {
          name: "links",
          type: "array",
          subFields: [
            {
              name: "label",
              type: "string",
            },
            {
              name: "href",
              type: "string",
            },
          ],
        },
      ],
    },
    {
      name: "policyAndTermsLinks",
      type: "array",
      subFields: [
        {
          name: "label",
          type: "string",
        },
        {
          name: "href",
          type: "string",
        },
      ],
    },
    {
      name: "copyright",
      type: "string",
    },
    {
      name: "socials",
      type: "array",
      subFields: [
        {
          name: "platformName", // e.g., Facebook, Twitter
          type: "string"
        },
        {
          name: "url", // URL to the social media platform
          type: "string"
        }
      ]
    }
  ],
});

Builder.registerComponent(Navbar, {
  name: "Navbar",
  inputs:[
    {
      name: "title",
      type: "string",
    },
    {
      name: "links",
      type: "array",
      subFields: [
        {
          name: "label",
          type: "string",
        },
        {
          name: "href",
          type: "string",
        },
      ],
    },
    {
      name: "logo",
      type: "image",
    },
    {
      name: "logoMobile",
      type: "image",
    },
    {
      name: "partnerLink",
      type: "string",
    },
    {
      name: "contactNumber",
      type: "string",
    },
  ],
});
