import { afterEach, expect, jest, test } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as GithubApiRequest from '../src/parts/GithubApiRequest/GithubApiRequest.ts'

const originalFetch = globalThis.fetch

afterEach(() => {
  GithubApiRequest.resetGithubApiMock()
  globalThis.fetch = originalFetch
})

test('requests GitHub with the recommended API headers', async () => {
  const response = new Response('[]')
  const mockFetch = jest.fn<typeof fetch>().mockResolvedValue(response)
  globalThis.fetch = mockFetch
  await expect(GithubApiRequest.request('https://api.github.com/repos/owner/repository/releases')).resolves.toBe(response)
  expect(mockFetch).toHaveBeenCalledWith('https://api.github.com/repos/owner/repository/releases', {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    },
  })
})

test('uses a custom mock network error', async () => {
  GithubApiRequest.mockGithubApi({ message: 'custom error', type: 'network-error' })
  await expect(GithubApiRequest.request('https://api.github.com/test')).rejects.toThrow('custom error')
})

test('stateful mock commands preserve the view state', async () => {
  const state = createDefaultState()
  expect(GithubApiRequest.handleMockGithubApi(state, { body: [], type: 'success' })).toBe(state)
  await expect(GithubApiRequest.request('https://api.github.com/test')).resolves.toBeInstanceOf(Response)
  expect(GithubApiRequest.handleResetGithubApiMock(state)).toBe(state)
})

test('uses explicit mock response values', async () => {
  GithubApiRequest.mockGithubApi({
    body: { message: 'custom body' },
    status: 500,
    statusText: 'Custom Server Error',
    type: 'response',
  })
  const response = await GithubApiRequest.request('https://api.github.com/test')
  expect(response.status).toBe(500)
  expect(response.statusText).toBe('Custom Server Error')
  await expect(response.json()).resolves.toStrictEqual({ message: 'custom body' })
})

test('defaults an omitted mock body to an empty array', async () => {
  GithubApiRequest.mockGithubApi({ type: 'success' })
  const response = await GithubApiRequest.request('https://api.github.com/test')
  await expect(response.json()).resolves.toStrictEqual([])
})

test('defaults a missing page query parameter when generating releases', async () => {
  GithubApiRequest.mockGithubApi({ releaseCount: 1, type: 'generated' })
  const response = await GithubApiRequest.request('https://api.github.com/test')
  await expect(response.json()).resolves.toHaveLength(1)
})
