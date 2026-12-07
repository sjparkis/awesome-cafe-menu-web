import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { useMenu } from '@/hooks/useMenu'
import { useCafeInfo } from '@/hooks/useCafeInfo'
import { MenuSlider2 } from '@/components/menu/MenuSlider2'

export function Slideshow() {
  const navigate = useNavigate()
  const { items, loading: itemsLoading } = useMenu(null)
  const { info, loading: infoLoading } = useCafeInfo()

  if (itemsLoading || infoLoading) {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center">
        <p className="text-white/40 text-sm tracking-widest">LOADING...</p>
      </div>
    )
  }

  const textTransition = (info.slideshow2_text_transition as 'fade' | 'slide-horizontal' | 'slide-vertical' | 'mixed') || 'fade'
  const bgTransition = (info.slideshow2_bg_transition as 'fade' | 'slide-horizontal' | 'slide-vertical' | 'mixed') || 'fade'
  const textDuration = parseInt(info.slideshow2_text_duration || '800', 10)
  const bgDuration = parseInt(info.slideshow2_bg_duration || '1200', 10)

  return (
    <React.Fragment>
      <Helmet>
        <title>Menu Slideshow — Awesome Roasters</title>
      </Helmet>
      <MenuSlider2
        items={items}
        onClose={() => navigate(-1)}
        textTransition={textTransition}
        bgTransition={bgTransition}
        textDuration={textDuration}
        bgDuration={bgDuration}
      />
    </React.Fragment>
  )
}
