import { avatarFileError, AVATAR_MAX_BYTES } from './AvatarField'

describe('avatarFileError', () => {
  it('accepts common image types under the size cap', () => {
    expect(avatarFileError({ type: 'image/jpeg', size: 1000 })).toBeNull()
    expect(avatarFileError({ type: 'image/webp', size: AVATAR_MAX_BYTES })).toBeNull()
  })
  it('rejects other types and oversized files', () => {
    expect(avatarFileError({ type: 'application/pdf', size: 10 })).toMatch('PNG, JPG')
    expect(avatarFileError({ type: 'image/svg+xml', size: 10 })).toMatch('PNG, JPG')
    expect(avatarFileError({ type: 'image/png', size: AVATAR_MAX_BYTES + 1 })).toMatch('5 MB')
  })
})
