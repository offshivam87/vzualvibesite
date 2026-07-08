import React from 'react'
import HomeClient from './HomeSections/HomeClient'

export const metadata = {
  title: 'VzualVibe | Best Video Editing & Web Development in Greater Noida',
  description: 'VzualVibe provides professional video editing and high-end website development services in Greater Noida. Boost your digital presence with the best creative agency in UP.',
  keywords: 'Video Editing Greater Noida, Website Development Greater Noida, Best Video Editor in Greater Noida, Web Design Services Greater Noida, VzualVibe Greater Noida',
  alternates: {
    canonical: 'https://vzualvibe.in',
  },
  openGraph: {
    title: 'VzualVibe - Video Editing & Web Development Experts',
    description: 'Greater Noida\'s leading agency for cinematic video editing and modern website solutions.',
    url: 'https://vzualvibe.in',
    siteName: 'VzualVibe',
    images: [
      {
        url: '../public/images/logo.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VzualVibe | Greater Noida Video & Web Agency',
    description: 'Transforming ideas into reality with expert editing and coding.',
    images: ['../public/images/logo.jpg'],
  },
}

const page = () => {
  return (
    <HomeClient />
  )
}

export default page