import { Request, Response } from 'express';
import Lead from '../models/Lead.model';
import { AuthRequest } from '../middleware/auth.middleware';
import { parseAsync } from 'json2csv';

// @desc    Get all leads with pagination, filtering, and sorting
// @route   GET /api/leads
// @access  Private
export const getLeads = async (req: AuthRequest, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const { status, source, search, sort } = req.query;

    let query: any = { isDeleted: { $ne: true } };

    // Filters
    if (status) {
      query.status = status;
    }

    if (source) {
      query.source = source;
    }

    // Search by Name or Email
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    // Sorting
    let sortOption: any = { createdAt: -1 }; // Default Latest
    if (sort === 'Oldest') {
      sortOption = { createdAt: 1 };
    }

    const leads = await Lead.find(query)
      .populate('createdBy', 'name email')
      .sort(sortOption)
      .skip(skip)
      .limit(limit);

    const total = await Lead.countDocuments(query);

    res.json({
      leads,
      pagination: {
        total,
        page,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Private
export const getLeadById = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('createdBy', 'name email');

    if (lead && lead.isDeleted !== true) {
      res.json(lead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create new lead
// @route   POST /api/leads
// @access  Private
export const createLead = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, status, source } = req.body;

    const leadExists = await Lead.findOne({ email });

    if (leadExists) {
      return res.status(400).json({ message: 'Lead with this email already exists' });
    }

    const lead = await Lead.create({
      name,
      email,
      status: status || 'New',
      source,
      createdBy: req.user._id,
    });

    res.status(201).json(lead);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a lead
// @route   PUT /api/leads/:id
// @access  Private
export const updateLead = async (req: AuthRequest, res: Response) => {
  try {
    const { name, email, status, source } = req.body;

    const lead = await Lead.findById(req.params.id);

    if (lead) {
      lead.name = name || lead.name;
      lead.email = email || lead.email;
      lead.status = status || lead.status;
      lead.source = source || lead.source;

      const updatedLead = await lead.save();
      res.json(updatedLead);
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a lead
// @route   DELETE /api/leads/:id
// @access  Private (Admin only or creator could be considered, let's keep simple Private)
export const deleteLead = async (req: AuthRequest, res: Response) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (lead && lead.isDeleted !== true) {
      lead.isDeleted = true;
      await lead.save();
      res.json({ message: 'Lead soft deleted' });
    } else {
      res.status(404).json({ message: 'Lead not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Export leads to CSV
// @route   GET /api/leads/export/csv
// @access  Private
export const exportLeadsCSV = async (req: AuthRequest, res: Response) => {
  try {
    const leads = await Lead.find({ isDeleted: { $ne: true } }).populate('createdBy', 'name');
    
    if (leads.length === 0) {
      return res.status(404).json({ message: 'No leads found to export' });
    }

    const fields = ['name', 'email', 'status', 'source', 'createdAt', 'createdBy.name'];
    const csv = await parseAsync(leads, { fields });

    res.header('Content-Type', 'text/csv');
    res.attachment('leads.csv');
    res.send(csv);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
