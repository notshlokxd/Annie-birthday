import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  calculateAge,
  getBirthdayCountdownState,
  isTargetBirthdayDay,
  padTwo,
} from '../src/utils/dateUtils.js'
import {
  EXACT_LETTER_TEXT,
  LETTER_SIGNATURE_LEAD,
  LETTER_SIGNATURE_NAME,
  CHILDHOOD_PHOTOS,
  MEMORY_PLACEHOLDERS,
  GOLDEN_STARS,
  SECRET_ENVELOPES,
  NAV_ITEMS,
} from '../src/data/annieContent.js'

describe('Annie Birthday Date & Age Calculations', () => {
  it('calculates Annie age accurately from 16 January 2010', () => {
    assert.equal(calculateAge(new Date(2026, 11, 1)), 16)
    assert.equal(calculateAge(new Date(2027, 0, 15, 23, 59, 59)), 16)
    assert.equal(calculateAge(new Date(2027, 0, 16, 0, 0, 0)), 17)
    assert.equal(calculateAge(new Date(2027, 5, 10)), 17)
  })

  it('returns upcoming countdown state before 16 January 2027 with non-negative units', () => {
    const state = getBirthdayCountdownState(new Date(2027, 0, 14, 12, 30, 15))
    assert.equal(state.status, 'upcoming')
    assert.equal(state.days, 1)
    assert.equal(state.hours, 11)
    assert.equal(state.minutes, 29)
    assert.equal(state.seconds, 45)
    assert.equal(state.currentAge, 16)
  })

  it('switches to birthday state on 16 January 2027', () => {
    const dayStart = new Date(2027, 0, 16, 0, 0, 0)
    const dayEvening = new Date(2027, 0, 16, 21, 15, 0)
    assert.equal(isTargetBirthdayDay(dayStart), true)
    assert.equal(getBirthdayCountdownState(dayStart).status, 'birthday')
    assert.equal(getBirthdayCountdownState(dayEvening).status, 'birthday')
    assert.equal(getBirthdayCountdownState(dayEvening).currentAge, 17)
  })

  it('switches to completed state after 16 January 2027 with zero negative countdown', () => {
    const after = new Date(2027, 0, 17, 0, 0, 0)
    const state = getBirthdayCountdownState(after)
    assert.equal(state.status, 'completed')
    assert.equal(state.days, 0)
    assert.equal(state.hours, 0)
    assert.equal(state.minutes, 0)
    assert.equal(state.seconds, 0)
    assert.equal(state.currentAge, 17)
  })

  it('formats two-digit numbers cleanly', () => {
    assert.equal(padTwo(0), '00')
    assert.equal(padTwo(7), '07')
    assert.equal(padTwo(17), '17')
  })
})

describe('Content & Asset Integrity', () => {
  it('preserves the exact verbatim Hinglish birthday letter and signature', () => {
    assert.equal(
      EXACT_LETTER_TEXT,
      'Soo.. Fianllyy.. after one moree frickinnn yearr of waitt.. Your birthdayy is hereee .. Yayyyy!!! First of all Happy Birthday Annieeee 💗 .. i hopee this year will bring happiness and everything you want in your life 🧿✨ .. and yaarr kya boluu maii you are 17 now 🫠 .. damnnn bare hogye yaar aap toh 😭 .. i cant beleive we are here i met you almost 5 years ago 🧿✨ .. crazy isnt it.. and lastly i will just sayy Oncee againn Happyy BIRTHDAYYY ANNIEE.. >333 .. ENJOYY YOURR DAYY.. I LOVEEE YOUU SOO MUCHHH 💗🧿✨'
    )
    assert.equal(LETTER_SIGNATURE_LEAD, 'With lots of love,')
    assert.equal(LETTER_SIGNATURE_NAME, 'Your favourite idiot >333')
  })

  it('includes all required navigation sections, envelopes, stars, and photo entries', () => {
    assert.deepEqual(
      NAV_ITEMS.map((i) => i.label),
      [
        'Home',
        'Birthday',
        'Little Annie',
        'Our Memories',
        'My Letter',
        'Surprises',
        'Final Note',
      ]
    )
    assert.equal(CHILDHOOD_PHOTOS.length, 2)
    assert.equal(MEMORY_PLACEHOLDERS.length, 2)
    assert.ok(GOLDEN_STARS.length >= 5)
    assert.deepEqual(
      SECRET_ENVELOPES.map((e) => e.message),
      [
        "You're genuinely one of the most fun people to talk to.",
        'Never lose that smile.',
        'Looking this iconic should honestly be illegal.',
        "Don't let all these compliments get to your head. 😭",
      ]
    )
  })

  it('has all required public image and audio assets present on disk', () => {
    const publicDir = path.resolve(process.cwd(), 'public')
    const requiredFiles = [
      'images/annie-childhood-01.webp',
      'images/annie-childhood-02.webp',
      'images/our-memory-01.webp',
      'images/our-memory-02.webp',
      'audio/birthday-music.mp3',
    ]
    for (const rel of requiredFiles) {
      const fullPath = path.join(publicDir, rel)
      assert.equal(fs.existsSync(fullPath), true, `Missing ${rel}`)
      assert.ok(fs.statSync(fullPath).size > 1024, `Empty file ${rel}`)
    }
  })
})
