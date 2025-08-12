'use client'
import Head from 'next/head'
import { useEffect, useState } from 'react'
import { getSupabase } from '../lib/supabase'

const IMAGES = [
  "https://i.pinimg.com/1200x/0e/9e/3a/0e9e3ab07206674f47c005a3ba113fa7.jpg",
  "https://i.pinimg.com/736x/66/42/fc/6642fcc68303d16da4b9a8b355c59320.jpg",
  "https://i.pinimg.com/736x/8d/64/c0/8d64c0fc87afdfdf3f19f5eeb700ec0a.jpg",
  "https://i.pinimg.com/736x/b5/6c/d2/b56cd20bf4f1bc58d5e24cb669cf69e6.jpg",
  "https://i.pinimg.com/736x/96/ad/5b/96ad5b6bba13f3f8b0ffc3deb11837ea.jpg",
  "https://i.pinimg.com/736x/69/da/4d/69da4d90be99fd350f04ca3715e2091e.jpg",
  "https://i.pinimg.com/736x/25/7f/ff/257fff11643e9acb7058a4bd66a5e349.jpg",
  "https://i.pinimg.com/736x/e4/3f/b6/e43fb69b8473426c21d14fdfe0851846.jpg",
  "https://i.pinimg.com/736x/98/ad/a1/98ada104526fed6d5883aed3e191e11e.jpg",
  "https://i.pinimg.com/736x/e1/67/b3/e167b38195375e7b253eec0079653894.jpg",
  "https://i.pinimg.com/736x/96/4b/2f/964b2f05a3107a5583b158406aefda97.jpg",
  "https://i.pinimg.com/736x/97/2c/30/972c30860aeae4d4e43f57117bb49a3b.jpg",
  "https://i.pinimg.com/736x/03/f2/c3/03f2c312421dc19ce8339218845af4b7.jpg",
  "https://i.pinimg.com/1200x/2c/8d/4c/2c8d4c77d1a9dc71e38b2f628c038214.jpg",
  "https://i.pinimg.com/736x/30/f7/c1/30f7c113b4c6c479a887c0819ff963e7.jpg",
  "https://i.pinimg.com/736x/30/0b/74/300b74730de24b8b1d99a8b29faa85d6.jpg",
  "https://i.pinimg.com/736x/68/a6/d7/68a6d795b627b93ac3866f3ab3d24e0e.jpg",
  "https://i.pinimg.com/1200x/80/6d/a9/806da94bc4cde6a18d9c8c0a7a39f74f.jpg",
  "https://i.pinimg.com/736x/89/f2/dc/89f2dcf9c3f8a0db2dc7fe8ba0efc89d.jpg",
  "https://i.pinimg.com/1200x/bd/93/be/bd93beb20c3d58ee82300a16542d52c5.jpg",
  "https://i.pinimg.com/736x/51/f2/ea/51f2ea8c14188206a34b52d5ad27e363.jpg",
  "https://i.pinimg.com/736x/3a/9e/8f/3a9e8ffd8ee5c77cbfc9942f3775930a.jpg",
  "https://i.pinimg.com/1200x/72/df/7f/72df7f2db2023588a752ce9036986dde.jpg",
  "https://i.pinimg.com/736x/9f/2d/ce/9f2dce383ee3ea95b80a61d5b1a485d6.jpg",
  "https://i.pinimg.com/736x/26/66/e4/2666e405c5f224f2f0af9a34e80b09e5.jpg",
  "https://i.pinimg.com/736x/ff/35/ec/ff35ecd97e027f0d49c824d35091eecf.jpg",
  "https://i.pinimg.com/736x/d6/96/06/d696065d9af460b837a7ebf24ec9388a.jpg",
  "https://i.pinimg.com/1200x/d5/b0/bd/d5b0bd715e34b06ab4d76db1a686a0e1.jpg",
  "https://i.pinimg.com/736x/da/4e/dc/da4edcbed3b20d45ca9482c12392019e.jpg",
  "https://i.pinimg.com/736x/90/d5/9f/90d59f13b0b85ca40a27af2232e9af3e.jpg",
  "https://i.pinimg.com/736x/6c/52/02/6c52024f02c27c85db41ce21e1299c22.jpg",
  "https://i.pinimg.com/736x/58/74/2c/58742c0a2ab56bfea6619448405a5491.jpg",
  "https://i.pinimg.com/1200x/bd/ab/1d/bdab1dcd8073a098f7981662bc832383.jpg",
  "https://i.pinimg.com/1200x/55/02/46/550246258ddbdc64563deb095479d300.jpg",
  "https://i.pinimg.com/736x/ba/17/1a/ba171ad0c882abc7d694dcc7cd2a6578.jpg",
  "https://i.pinimg.com/736x/53/09/f4/5309f4a3380d713ed6fc4be4702e4515.jpg",
  "https://i.pinimg.com/1200x/e9/65/e2/e965e2632a42c86e4209c05b1e2fe23d.jpg",
  "https://i.pinimg.com/1200x/50/25/4a/50254a10877530e3e5dec0d0d08661c0.jpg",
  "https://i.pinimg.com/1200x/da/91/d6/da91d609afd8e5d53bb2e427c29398d7.jpg",
  "https://i.pinimg.com/736x/4f/02/b2/4f02b2f325d508956c92a77e6c93c8ba.jpg",
  "https://i.pinimg.com/736x/f1/3c/5a/f13c5a39cc7f852f46885b5a4b47537c.jpg",
  "https://i.pinimg.com/736x/8d/21/f0/8d21f03add3f202bd5ce1205f16e840e.jpg",
  "https://i.pinimg.com/1200x/16/62/90/166290580733ebc55ab5c297ea320fa1.jpg",
  "https://i.pinimg.com/1200x/98/43/58/9843583fb405304d21abb804018d94e6.jpg",
  "https://i.pinimg.com/736x/b3/e2/49/b3e249f85643d6ca113e04f7e66f5a1e.jpg",
  "https://i.pinimg.com/736x/89/43/43/894343585ac4052555fe9efc301b6b59.jpg",
  "https://i.pinimg.com/736x/ab/ec/6f/abec6ffceaad711a633bdd37c0e539d3.jpg",
  "https://i.pinimg.com/1200x/89/20/62/8920622436a92b27cd598b490c43b655.jpg",
  "https://i.pinimg.com/736x/0b/1e/e6/0b1ee6704b41daffaa907180f9f2c3be.jpg",
  "https://i.pinimg.com/736x/02/16/f9/0216f943f6a62501e9d89537f3d54dfe.jpg"
]

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)]

export default function Page() {
  const [quote, setQuote] = useState('')
  const [img, setImg] = useState(null)
  const [loading, setLoading] = useState(true)
  const [aspect, setAspect] = useState(16 / 9)

  async function load() {
  setLoading(true)
  const supabase = getSupabase()
  const { data, error } = await supabase.rpc('get_random_quote')
  if (!error && data) setQuote(data)
  setImg(pick(IMAGES))
}

  useEffect(() => { load() }, [])

  return (
    <>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com"/>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet"/>
      </Head>

      <div className="nav">
        <span className="dot" />
        <span className="brand">Lilac&nbsp;Mood</span>
      </div>
      <div className="glow-line" />

      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <div className="bg-orb orb-3" />

      <main className="shell">
        <section className="card">
          <header className="header">
            <h1 className="title">Для тебя</h1>
            <div className="badge">ежедневное вдохновение</div>
          </header>

          <div className="frame">
            <div className="pic" style={{ aspectRatio: aspect }}>
              {img && (
                <img
                  src={img}
                  alt=""
                  style={{ opacity: loading ? .4 : 1, objectFit: 'contain', width: '100%', height: '100%' }}
                  onLoad={(e) => {
                    setLoading(false)
                    const { naturalWidth, naturalHeight } = e.target
                    setAspect(naturalWidth / naturalHeight)
                  }}
                  onError={() => setImg(pick(IMAGES))}
                />
              )}
              <div className="shine" />
              {loading && (
                <div className="loader">Загружаю красоту…</div>
              )}
            </div>
          </div>

          <div className="controls">
            <p className="quote">{quote || '…'}</p>
            <button className="btn" onClick={load}>Ещё</button>
            <p className="hint">Лилово-серебристое настроение ✨</p>
          </div>
        </section>
      </main>
    </>
  )
}
