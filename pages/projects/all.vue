<script setup lang="ts">
import { useHead } from '#imports'
import { projectGroups } from '../../utils/site'

useHead({ title: 'More Projects | T Triangle Limited' })
</script>

<template>
  <div>
    <PageHero
      eyebrow="Project Portfolio"
      title="More project work"
      text="A wider selection of completed and current jobs, grouped by the kind of work."
    />
    <section class="section">
      <div class="container-x space-y-14">
        <div v-for="group in projectGroups" :key="group.title">
          <h2 class="text-3xl text-brand">{{ group.title }}</h2>
          <div class="mt-5 overflow-x-auto border-t-2 border-brand">
            <table class="w-full min-w-[760px] text-left">
              <thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Project</th><th class="py-4 pr-4">Client</th><th class="py-4 pr-4">Year</th><th class="py-4">What we did</th></tr></thead>
              <tbody><tr v-for="row in group.projects" :key="row[0]" class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">{{ row[0] }}</td><td class="py-5 pr-4">{{ row[1] }}</td><td class="py-5 pr-4">{{ row[2] }}</td><td class="py-5 text-slate-600">{{ row[3] }}</td></tr></tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
