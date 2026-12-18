package com.brentvatne.exoplayer

import androidx.media3.datasource.cache.CacheDataSource
import androidx.media3.datasource.cache.LeastRecentlyUsedCacheEvictor
import androidx.media3.datasource.cache.SimpleCache

fun cacheDir(context: android.content.Context) = context.cacheDir
