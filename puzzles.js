window.CPP_PUZZLES = [
  {
    id: 'semicolon',
    description: 'This line is missing required punctuation.',
    code: 'int total = 42\nstd::cout << total << "\\n";',
    hint: 'C++ statements end with a semicolon.',
    solutions: [
      'int total = 42;\nstd::cout << total << "\\n";'
    ]
  },
  {
    id: 'loop',
    description: 'This loop stops one iteration too early.',
    code: 'int sum = 0;\nfor (int i = 1; i < 5; ++i) {\n  sum += i;\n}',
    hint: 'The loop should include the value 5.',
    solutions: [
      'int sum = 0;\nfor (int i = 1; i <= 5; ++i) {\n  sum += i;\n}',
      'int sum = 0;\nfor (int i = 1; i < 6; ++i) {\n  sum += i;\n}'
    ]
  },
  {
    id: 'initialization',
    description: 'The return value may be uninitialized.',
    code: 'int getLimit() {\n  int limit;\n  return limit;\n}',
    hint: 'Give limit an initial value, or return a known value directly.',
    solutions: [
      'int getLimit() {\n  int limit = 100;\n  return limit;\n}',
      'int getLimit() {\n  int limit = 0;\n  return limit;\n}',
      'int getLimit() {\n  return 100;\n}'
    ]
  }
];
