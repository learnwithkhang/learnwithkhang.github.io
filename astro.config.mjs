import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://fluteintherain.github.io',
  // Served as the project site of the repo named `blog`, next to the portfolio at the root.
  base: '/blog',
  redirects: {
    '/go-fundamentals-toolchain-modules-packages-types/': '/blog/go-first-program-modules-packages/',
    '/go-fundamentals-composite-types-structs-methods-interfaces/': '/blog/go-structs-methods-interfaces/',
    '/go-fundamentals-errors-concurrency-goroutines-channels-testing/': '/blog/go-goroutines-channels-select/',
    '/go-variables-types-pointers-functions/': '/blog/go-first-program-modules-packages/',
    '/go-memory-data-types-slices-maps-strings/': '/blog/go-slices-maps-strings/',
    '/go-abstractions-interfaces-generics-errors/': '/blog/go-structs-methods-interfaces/',
    '/go-concurrency-scheduler-channels-context-mutexes/': '/blog/go-runtime-scheduler-memory-gc/',
    '/go-hardware-cpu-caches-virtual-memory-gc-allocator/': '/blog/go-runtime-scheduler-memory-gc/',
    '/go-production-stdlib-cpu-cache-gc-kubernetes/': '/blog/go-http-service-net-http-json-middleware/',
    '/go-observability-metrics-microbenchmarks-benchstat/': '/blog/go-benchmarking-and-profiling/',
    '/go-profiling-pprof-flamegraphs-off-cpu-continuous/': '/blog/go-benchmarking-and-profiling/',
    '/go-efficiency-workflow-raer-tfbo-hardware-memory/': '/blog/go-optimization-when-and-how/',
    '/go-three-rs-optimization-patterns-streaming-pooling/': '/blog/go-optimization-when-and-how/',
    '/backend-http-request-lifecycle/': '/blog/backend-go-http-request-lifecycle/',
    '/backend-http-request-lifecycle/quiz/': '/blog/backend-go-http-request-lifecycle/quiz/',
    '/backend-rest-api-design/': '/blog/backend-go-rest-api-design/',
    '/backend-rest-api-design/quiz/': '/blog/backend-go-rest-api-design/quiz/',
    '/backend-validation-schemas/': '/blog/backend-go-validation-schemas/',
    '/backend-validation-schemas/quiz/': '/blog/backend-go-validation-schemas/quiz/',
    '/backend-layered-architecture/': '/blog/backend-go-layered-architecture/',
    '/backend-layered-architecture/quiz/': '/blog/backend-go-layered-architecture/quiz/',
    '/backend-database-access-layer/': '/blog/backend-go-database-access-layer/',
    '/backend-database-access-layer/quiz/': '/blog/backend-go-database-access-layer/quiz/',
    '/backend-async-concurrency-workers/': '/blog/backend-go-concurrency-in-a-service/',
    '/backend-async-concurrency-workers/quiz/': '/blog/backend-go-concurrency-in-a-service/quiz/',
    '/backend-auth-oauth2-jwt/': '/blog/backend-go-auth-oauth2-jwt/',
    '/backend-auth-oauth2-jwt/quiz/': '/blog/backend-go-auth-oauth2-jwt/quiz/',
    '/backend-caching-queues/': '/blog/backend-go-caching-queues/',
    '/backend-caching-queues/quiz/': '/blog/backend-go-caching-queues/quiz/',
    '/backend-testing-strategy/': '/blog/backend-go-testing-strategy/',
    '/backend-testing-strategy/quiz/': '/blog/backend-go-testing-strategy/quiz/',
    '/backend-observability/': '/blog/backend-go-observability/',
    '/backend-observability/quiz/': '/blog/backend-go-observability/quiz/',
    '/backend-performance-p99/': '/blog/backend-go-performance-p99/',
    '/backend-performance-p99/quiz/': '/blog/backend-go-performance-p99/quiz/',
    '/backend-production-deploy/': '/blog/backend-go-production-deploy/',
    '/backend-production-deploy/quiz/': '/blog/backend-go-production-deploy/quiz/',
  },
  integrations: [mdx(), react(), sitemap()],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light-high-contrast', dark: 'github-dark' },
      defaultColor: false,
      wrap: true,
    },
  },
});
