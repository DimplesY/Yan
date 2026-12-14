import assert from 'node:assert/strict'
import test from 'node:test'
import { PORTFOLIO_PROJECTS, parseGitHubRepoStatsHtml, parseGitHubRepoStatsJson } from '../lib/projects'

test('includes fastapi-ai-starter and uniapp-unocss-starter with valid repository links', () => {
  const slugs = PORTFOLIO_PROJECTS.map((item) => item.slug)
  assert.deepEqual(slugs, ['fastapi-ai-starter', 'uniapp-unocss-starter'])

  for (const project of PORTFOLIO_PROJECTS) {
    assert.match(project.repoUrl, /^https:\/\/github\.com\/DimplesY\/[a-z0-9-]+$/)
    assert.ok(project.summary.length > 0)
    assert.ok(project.stack.length >= 3)
    assert.ok(project.quickStartCommand.length > 0)
  }
})

test('parses embedded star and fork counts from GitHub repository HTML', () => {
  const html = `
    <script>
      {"stargazerCount":34,"watcherCount":1,"forksCount":1,"stargazersPath":"/DimplesY/fastapi-ai-starter/stargazers"}
    </script>
  `
  assert.deepEqual(parseGitHubRepoStatsHtml(html), { stars: 34, forks: 1 })
  assert.equal(parseGitHubRepoStatsHtml(''), null)
  assert.equal(parseGitHubRepoStatsHtml('<html>no stats</html>'), null)
})

test('parses fallback GitHub REST API JSON safely', () => {
  assert.deepEqual(parseGitHubRepoStatsJson({ stargazers_count: 33, forks_count: 6 }), { stars: 33, forks: 6 })
  assert.deepEqual(parseGitHubRepoStatsJson({ stargazers_count: 12 }), { stars: 12, forks: 0 })
  assert.equal(parseGitHubRepoStatsJson(null), null)
  assert.equal(parseGitHubRepoStatsJson({}), null)
})
