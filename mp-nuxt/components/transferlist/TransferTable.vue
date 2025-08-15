<template>
  <el-table :data="rows" stripe border>
    <el-table-column prop="date" label="Date of transfer" width="200" />
    <el-table-column prop="status" label="Status" width="150" />
    <el-table-column label="Download">
      <template #default>
        <DownloadButtons />
      </template>
    </el-table-column>
  </el-table>
</template>

<script setup>
import DownloadButtons from './DownloadButtons.vue'

const rows = [
  { date: '2025-08-10', status: 'Completed' },
  { date: '2025-08-09', status: 'Pending' },
  { date: '2025-08-08', status: 'Failed' },
]
</script>
